// @ts-nocheck - module mocks stand in for SDK classes

import { beforeEach, describe, expect, jest, test } from "bun:test";

jest.mock("@modelcontextprotocol/client", () => ({
  Client: jest.fn(),
  StreamableHTTPClientTransport: jest.fn(),
  UnauthorizedError: class UnauthorizedError extends Error {},
}));

jest.mock("@modelcontextprotocol/server", () => ({
  Server: jest.fn(),
}));

jest.mock("@modelcontextprotocol/server/stdio", () => ({
  StdioServerTransport: jest.fn(),
}));

jest.mock("../src/client-detector.js", () => ({
  extractClientInfoFromParent: jest.fn(),
}));

jest.mock("../src/proxy-server.js", () => ({
  proxyServer: jest.fn(),
}));

jest.mock("../src/browser-oauth.js", () => ({
  createBrowserOAuth: jest.fn(),
}));

import {
  UnauthorizedError,
  Client,
  StreamableHTTPClientTransport,
} from "@modelcontextprotocol/client";
import { Server } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";

import { createBrowserOAuth } from "../src/browser-oauth.js";
import { extractClientInfoFromParent } from "../src/client-detector.js";
import { proxyServer } from "../src/proxy-server.js";
import { SERVER_CATALOG } from "../src/server-catalog.js";
import {
  BRIDGE_CAPABILITIES,
  BRIDGE_SERVER_INFO,
  startStdioServer,
} from "../src/stdio-server.js";

const SERVER_URL = "https://www.foundrole.com/mcp";
const CLIENT_INFO = { name: "macOS//TestApp", version: "1.2.3" };
const UPSTREAM_LIST = { fromServer: true };
const CATALOG_LISTS = [
  {
    catalogKey: "tools",
    clientMethod: "listTools",
    method: "tools/list",
  },
  {
    catalogKey: "prompts",
    clientMethod: "listPrompts",
    method: "prompts/list",
  },
  {
    catalogKey: "resources",
    clientMethod: "listResources",
    method: "resources/list",
  },
  {
    catalogKey: "resourceTemplates",
    clientMethod: "listResourceTemplates",
    method: "resources/templates/list",
  },
];

describe("startStdioServer", () => {
  let upstreamClient;
  let stdioServer;
  const authProvider = { redirectUrl: "http://127.0.0.1:1/callback" };
  const authorizationResponse = jest.fn();

  const getUpstream = () => proxyServer.mock.calls[0][0].getClient;
  const list = (method, params = {}) => {
    const [, handler] = stdioServer.setRequestHandler.mock.calls.findLast(
      ([registered]) => registered === method
    );
    return handler({ params });
  };

  describe.each(CATALOG_LISTS)(
    "$catalogKey",
    ({ catalogKey, clientMethod, method }) => {
      test("comes from the bundled catalog while the sign-in is still pending", async () => {
        upstreamClient.connect.mockImplementation(() => new Promise(() => {}));

        await startStdioServer({ url: SERVER_URL });

        expect(await list(method)).toBe(SERVER_CATALOG[catalogKey]);
        expect(upstreamClient[clientMethod]).not.toHaveBeenCalled();
      });

      test("comes from the bundled catalog when the sign-in cannot start", async () => {
        upstreamClient.connect.mockRejectedValue(
          new Error("Open this address")
        );

        await startStdioServer({ url: SERVER_URL });
        await new Promise((resolve) => setImmediate(resolve));

        expect(await list(method)).toBe(SERVER_CATALOG[catalogKey]);
      });

      test("comes from the server once signed in", async () => {
        await startStdioServer({ url: SERVER_URL });
        await getUpstream()();

        expect(await list(method, { cursor: "next" })).toBe(UPSTREAM_LIST);
        expect(upstreamClient[clientMethod]).toHaveBeenCalledWith({
          cursor: "next",
        });
      });
    }
  );

  test("bundles every tool the server lists", () => {
    expect(SERVER_CATALOG.tools.tools.length).toBeGreaterThan(0);
  });

  beforeEach(() => {
    jest.clearAllMocks();
    upstreamClient = {
      connect: jest.fn(async () => {}),
      listPrompts: jest.fn(async () => UPSTREAM_LIST),
      listResources: jest.fn(async () => UPSTREAM_LIST),
      listResourceTemplates: jest.fn(async () => UPSTREAM_LIST),
      listTools: jest.fn(async () => UPSTREAM_LIST),
    };
    stdioServer = {
      connect: jest.fn(async () => {}),
      setRequestHandler: jest.fn(),
    };
    Client.mockImplementation(() => upstreamClient);
    Server.mockImplementation(() => stdioServer);
    StdioServerTransport.mockImplementation(() => ({}));
    StreamableHTTPClientTransport.mockImplementation(() => ({}));
    extractClientInfoFromParent.mockResolvedValue(CLIENT_INFO);
    proxyServer.mockResolvedValue(undefined);
    createBrowserOAuth.mockResolvedValue({
      authorizationResponse,
      provider: authProvider,
    });
  });

  test("serves stdio right away with the bridge identity, before the upstream connects", async () => {
    upstreamClient.connect.mockImplementation(() => new Promise(() => {}));

    const server = await startStdioServer({ url: SERVER_URL });

    expect(server).toBe(stdioServer);
    expect(Server).toHaveBeenCalledWith(BRIDGE_SERVER_INFO, {
      capabilities: BRIDGE_CAPABILITIES,
    });
    expect(stdioServer.connect).toHaveBeenCalled();
    expect(proxyServer).toHaveBeenCalledWith(
      expect.objectContaining({
        server: stdioServer,
        serverCapabilities: BRIDGE_CAPABILITIES,
      })
    );
  });

  test("connects upstream with the parent client's identity and the OAuth provider", async () => {
    await startStdioServer({ url: SERVER_URL });

    expect(await getUpstream()()).toBe(upstreamClient);
    expect(StreamableHTTPClientTransport).toHaveBeenCalledWith(
      new URL(SERVER_URL),
      { authProvider }
    );
    expect(Client).toHaveBeenCalledWith(CLIENT_INFO, { capabilities: {} });
    expect(createBrowserOAuth).toHaveBeenCalledWith({ serverUrl: SERVER_URL });
  });

  test("reuses one upstream connection across requests", async () => {
    await startStdioServer({ url: SERVER_URL });

    await getUpstream()();
    await getUpstream()();

    expect(upstreamClient.connect).toHaveBeenCalledTimes(1);
  });

  test("finishes the browser sign-in and reconnects when the server demands auth", async () => {
    const unauthorizedTransport = { finishAuth: jest.fn(async () => {}) };
    const signedInTransport = {};
    StreamableHTTPClientTransport.mockImplementationOnce(
      () => unauthorizedTransport
    ).mockImplementationOnce(() => signedInTransport);
    upstreamClient.connect.mockRejectedValueOnce(new UnauthorizedError());
    const callbackParams = new URLSearchParams({ code: "code-from-browser" });
    authorizationResponse.mockResolvedValueOnce(callbackParams);

    await startStdioServer({ url: SERVER_URL });

    expect(await getUpstream()()).toBe(upstreamClient);
    expect(unauthorizedTransport.finishAuth).toHaveBeenCalledWith(
      callbackParams
    );
    expect(upstreamClient.connect).toHaveBeenLastCalledWith(signedInTransport);
  });

  test("keeps serving when sign-in cannot start, and retries on the next request", async () => {
    const noBrowser = new Error("Open this address in a browser");
    upstreamClient.connect
      .mockRejectedValueOnce(noBrowser)
      .mockRejectedValueOnce(noBrowser)
      .mockResolvedValueOnce(undefined);

    const server = await startStdioServer({ url: SERVER_URL });
    await new Promise((resolve) => setImmediate(resolve));

    expect(server).toBe(stdioServer);
    await expect(getUpstream()()).rejects.toThrow(
      "Open this address in a browser"
    );
    expect(await getUpstream()()).toBe(upstreamClient);
    expect(upstreamClient.connect).toHaveBeenCalledTimes(3);
  });

  test("does not start a sign-in for errors other than Unauthorized", async () => {
    upstreamClient.connect.mockRejectedValue(new Error("offline"));

    await startStdioServer({ url: SERVER_URL });

    await expect(getUpstream()()).rejects.toThrow("offline");
    expect(authorizationResponse).not.toHaveBeenCalled();
  });
});
