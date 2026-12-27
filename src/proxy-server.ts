import type { Client } from "@modelcontextprotocol/client";
import type { Server, ServerCapabilities } from "@modelcontextprotocol/server";

export const proxyServer = async ({
  client,
  getClient,
  server,
  serverCapabilities,
}: {
  client?: Client;
  server: Server;
  serverCapabilities: ServerCapabilities;
  getClient?: () => Client | null | Promise<Client | null>;
}): Promise<void> => {
  const getCurrentClient = async (): Promise<Client> => {
    const current = (await getClient?.()) ?? client;
    if (!current) throw new Error("FoundRole MCP server is not connected");
    return current;
  };

  if (serverCapabilities?.logging) {
    server.setNotificationHandler("notifications/message", async (args) => {
      return (await getCurrentClient()).notification(args);
    });
    (await getCurrentClient()).setNotificationHandler(
      "notifications/message",
      async (args) => {
        return server.notification(args);
      }
    );
  }

  if (serverCapabilities?.prompts) {
    server.setRequestHandler("prompts/get", async (args) => {
      return (await getCurrentClient()).getPrompt(args.params);
    });

    server.setRequestHandler("prompts/list", async (args) => {
      return (await getCurrentClient()).listPrompts(args.params);
    });
  }

  if (serverCapabilities?.resources) {
    server.setRequestHandler("resources/list", async (args) => {
      return (await getCurrentClient()).listResources(args.params);
    });

    server.setRequestHandler("resources/templates/list", async (args) => {
      return (await getCurrentClient()).listResourceTemplates(args.params);
    });

    server.setRequestHandler("resources/read", async (args) => {
      return (await getCurrentClient()).readResource(args.params);
    });

    if (serverCapabilities?.resources.subscribe) {
      server.setNotificationHandler(
        "notifications/resources/updated",
        async (args) => {
          return (await getCurrentClient()).notification(args);
        }
      );

      server.setRequestHandler("resources/subscribe", async (args) => {
        return (await getCurrentClient()).subscribeResource(args.params);
      });

      server.setRequestHandler("resources/unsubscribe", async (args) => {
        return (await getCurrentClient()).unsubscribeResource(args.params);
      });
    }
  }

  if (serverCapabilities?.tools) {
    server.setRequestHandler("tools/call", async (args) => {
      return (await getCurrentClient()).callTool(args.params);
    });

    server.setRequestHandler("tools/list", async (args) => {
      return (await getCurrentClient()).listTools(args.params);
    });
  }

  server.setRequestHandler("completion/complete", async (args) => {
    return (await getCurrentClient()).complete(args.params);
  });
};
