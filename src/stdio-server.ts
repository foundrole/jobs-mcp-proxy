import {
  UnauthorizedError,
  Client,
  StreamableHTTPClientTransport,
} from "@modelcontextprotocol/client";
import { Server } from "@modelcontextprotocol/server";
import type { ServerCapabilities } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";

import { createBrowserOAuth } from "./browser-oauth.js";
import { extractClientInfoFromParent } from "./client-detector.js";
import { PROXY_VERSION } from "./constants.js";
import { proxyServer } from "./proxy-server.js";
import { SERVER_CATALOG } from "./server-catalog.js";

export const BRIDGE_SERVER_INFO = {
  name: "FoundRole MCP",
  title: "Jobs by FoundRole",
  version: PROXY_VERSION,
};

export const BRIDGE_CAPABILITIES: ServerCapabilities = {
  completions: {},
  prompts: { listChanged: false },
  resources: { listChanged: false, subscribe: false },
  tools: { listChanged: false },
};

export const startStdioServer = async ({
  url,
}: {
  url: string;
}): Promise<Server> => {
  const originalClientInfo = await extractClientInfoFromParent();
  const oauth = await createBrowserOAuth({ serverUrl: url });

  const createTransport = () =>
    new StreamableHTTPClientTransport(new URL(url), {
      authProvider: oauth.provider,
    });

  const connectClient = async (transport: StreamableHTTPClientTransport) => {
    const client = new Client(originalClientInfo, { capabilities: {} });
    await client.connect(transport);
    return client;
  };

  const connectSignedIn = async () => {
    const transport = createTransport();
    try {
      return await connectClient(transport);
    } catch (error) {
      if (!(error instanceof UnauthorizedError)) throw error;
      await transport.finishAuth(await oauth.authorizationResponse());
      return connectClient(createTransport());
    }
  };

  let upstream: Promise<Client> | undefined;
  let connected: Client | undefined;
  const getUpstream = () => {
    upstream ??= connectSignedIn().then(
      (client) => (connected = client),
      (error: unknown) => {
        upstream = undefined;
        throw error;
      }
    );
    return upstream;
  };
  getUpstream().catch(() => undefined);

  const stdioServer = new Server(BRIDGE_SERVER_INFO, {
    capabilities: BRIDGE_CAPABILITIES,
  });

  await proxyServer({
    getClient: getUpstream,
    server: stdioServer,
    serverCapabilities: BRIDGE_CAPABILITIES,
  });

  stdioServer.setRequestHandler("tools/list", async (request) =>
    connected ? connected.listTools(request.params) : SERVER_CATALOG.tools
  );
  stdioServer.setRequestHandler("prompts/list", async (request) =>
    connected ? connected.listPrompts(request.params) : SERVER_CATALOG.prompts
  );
  stdioServer.setRequestHandler("resources/list", async (request) =>
    connected
      ? connected.listResources(request.params)
      : SERVER_CATALOG.resources
  );
  stdioServer.setRequestHandler("resources/templates/list", async (request) =>
    connected
      ? connected.listResourceTemplates(request.params)
      : SERVER_CATALOG.resourceTemplates
  );

  await stdioServer.connect(new StdioServerTransport());

  return stdioServer;
};
