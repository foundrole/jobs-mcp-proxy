/**
 * proxy-server functionality tests
 * Tests MCP request/response proxying with comprehensive coverage
 */

// @ts-nocheck - Complex mocking scenarios with MCP SDK types

import { afterEach, beforeEach, describe, expect, jest, test } from "bun:test";

// Create mock implementations using jest.fn with manual implementation
const mockClient = {
  callTool: jest.fn(async () => ({
    content: [{ text: "Tool response", type: "text" }],
  })),
  complete: jest.fn(async () => ({
    completion: {
      hasMore: false,
      total: 1,
      values: ["test completion"],
    },
  })),
  getPrompt: jest.fn(async () => ({
    messages: [
      { content: { text: "Test prompt", type: "text" }, role: "user" },
    ],
  })),
  listPrompts: jest.fn(async () => ({
    prompts: [{ description: "Test prompt", name: "test-prompt" }],
  })),
  listResources: jest.fn(async () => ({
    resources: [{ name: "Test Resource", uri: "test://resource" }],
  })),
  listResourceTemplates: jest.fn(async () => ({
    resourceTemplates: [{ name: "Test Template", uriTemplate: "test://{id}" }],
  })),
  listTools: jest.fn(async () => ({
    tools: [{ description: "Test tool", name: "test-tool" }],
  })),
  notification: jest.fn(async () => void 0),
  readResource: jest.fn(async () => ({
    contents: [{ text: "Resource content", type: "text" }],
  })),
  setNotificationHandler: jest.fn(),
  subscribeResource: jest.fn(async () => ({})),
  unsubscribeResource: jest.fn(async () => ({})),
} as unknown as Client;

const mockServer = {
  notification: jest.fn(async () => void 0),
  setNotificationHandler: jest.fn(),
  setRequestHandler: jest.fn(),
} as any;

import type { Client } from "@modelcontextprotocol/client";

import { proxyServer } from "../src/proxy-server.js";

describe("proxy-server Tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    // Restore mock implementations after clear
    (mockClient.getPrompt as jest.Mock).mockImplementation(async () => ({
      messages: [
        { content: { text: "Test prompt", type: "text" }, role: "user" },
      ],
    }));
    (mockClient.listPrompts as jest.Mock).mockImplementation(async () => ({
      prompts: [{ description: "Test prompt", name: "test-prompt" }],
    }));
    (mockClient.listResources as jest.Mock).mockImplementation(async () => ({
      resources: [{ name: "Test Resource", uri: "test://resource" }],
    }));
    (mockClient.readResource as jest.Mock).mockImplementation(async () => ({
      contents: [{ text: "Resource content", type: "text" }],
    }));
    (mockClient.subscribeResource as jest.Mock).mockImplementation(
      async () => ({})
    );
    (mockClient.callTool as jest.Mock).mockImplementation(async () => ({
      content: [{ text: "Tool response", type: "text" }],
    }));
    (mockClient.listTools as jest.Mock).mockImplementation(async () => ({
      tools: [{ description: "Test tool", name: "test-tool" }],
    }));
    (mockClient.complete as jest.Mock).mockImplementation(async () => ({
      completion: {
        hasMore: false,
        total: 1,
        values: ["test completion"],
      },
    }));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("Logging Capabilities", () => {
    test("sets up logging handlers when logging capability is present", async () => {
      const serverCapabilities = { logging: {} };

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      expect(mockServer.setNotificationHandler).toHaveBeenCalledWith(
        "notifications/message",
        expect.any(Function)
      );
      expect(mockClient.setNotificationHandler).toHaveBeenCalledWith(
        "notifications/message",
        expect.any(Function)
      );
    });

    test("server logging handler forwards to client", async () => {
      const serverCapabilities = { logging: {} };

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      // Get the handler function that was registered
      const serverLogHandler = (
        mockServer.setNotificationHandler as jest.Mock
      ).mock.calls.find(
        (call: any[]) => call[0] === "notifications/message"
      )?.[1];

      expect(serverLogHandler).toBeDefined();

      // Test the handler
      const logArgs = {
        method: "notifications/message",
        params: { level: "info", message: "test" },
      };
      await serverLogHandler(logArgs);

      expect(mockClient.notification).toHaveBeenCalledWith(logArgs);
    });

    test("client logging handler forwards to server", async () => {
      const serverCapabilities = { logging: {} };

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      // Get the handler function that was registered
      const clientLogHandler = (
        mockClient.setNotificationHandler as jest.Mock
      ).mock.calls.find(
        (call: any[]) => call[0] === "notifications/message"
      )?.[1];

      expect(clientLogHandler).toBeDefined();

      // Test the handler
      const logArgs = {
        method: "notifications/message",
        params: { level: "error", message: "test error" },
      };
      await clientLogHandler(logArgs);

      expect(mockServer.notification).toHaveBeenCalledWith(logArgs);
    });

    test("does not set up logging handlers when logging capability is absent", async () => {
      const serverCapabilities = {};

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      // Should not have set logging handlers
      expect(mockServer.setNotificationHandler).not.toHaveBeenCalledWith(
        "notifications/message",
        expect.any(Function)
      );
    });
  });

  describe("Prompts Capabilities", () => {
    test("sets up prompt handlers when prompts capability is present", async () => {
      const serverCapabilities = { prompts: {} };

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      expect(mockServer.setRequestHandler).toHaveBeenCalledWith(
        "prompts/get",
        expect.any(Function)
      );
      expect(mockServer.setRequestHandler).toHaveBeenCalledWith(
        "prompts/list",
        expect.any(Function)
      );
    });

    test("getPrompt handler forwards to client", async () => {
      const serverCapabilities = { prompts: {} };

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      const getPromptHandler = (
        mockServer.setRequestHandler as jest.Mock
      ).mock.calls.find((call: any[]) => call[0] === "prompts/get")?.[1];

      expect(getPromptHandler).toBeDefined();

      const promptArgs = { params: { arguments: {}, name: "test-prompt" } };
      const result = await getPromptHandler(promptArgs);

      expect(mockClient.getPrompt).toHaveBeenCalledWith(promptArgs.params);
      expect(result).toEqual({
        messages: [
          { content: { text: "Test prompt", type: "text" }, role: "user" },
        ],
      });
    });

    test("listPrompts handler forwards to client", async () => {
      const serverCapabilities = { prompts: {} };

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      const listPromptsHandler = (
        mockServer.setRequestHandler as jest.Mock
      ).mock.calls.find((call: any[]) => call[0] === "prompts/list")?.[1];

      expect(listPromptsHandler).toBeDefined();

      const listArgs = { params: { cursor: "test" } };
      const result = await listPromptsHandler(listArgs);

      expect(mockClient.listPrompts).toHaveBeenCalledWith(listArgs.params);
      expect(result).toEqual({
        prompts: [{ description: "Test prompt", name: "test-prompt" }],
      });
    });

    test("does not set up prompt handlers when prompts capability is absent", async () => {
      const serverCapabilities = {};

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      expect(mockServer.setRequestHandler).not.toHaveBeenCalledWith(
        "prompts/get",
        expect.any(Function)
      );
      expect(mockServer.setRequestHandler).not.toHaveBeenCalledWith(
        "prompts/list",
        expect.any(Function)
      );
    });
  });

  describe("Resources Capabilities", () => {
    test("sets up basic resource handlers when resources capability is present", async () => {
      const serverCapabilities = { resources: {} };

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      expect(mockServer.setRequestHandler).toHaveBeenCalledWith(
        "resources/list",
        expect.any(Function)
      );
      expect(mockServer.setRequestHandler).toHaveBeenCalledWith(
        "resources/templates/list",
        expect.any(Function)
      );
      expect(mockServer.setRequestHandler).toHaveBeenCalledWith(
        "resources/read",
        expect.any(Function)
      );
    });

    test("sets up subscription handlers when subscribe capability is enabled", async () => {
      const serverCapabilities = { resources: { subscribe: true } };

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      expect(mockServer.setNotificationHandler).toHaveBeenCalledWith(
        "notifications/resources/updated",
        expect.any(Function)
      );
      expect(mockServer.setRequestHandler).toHaveBeenCalledWith(
        "resources/subscribe",
        expect.any(Function)
      );
      expect(mockServer.setRequestHandler).toHaveBeenCalledWith(
        "resources/unsubscribe",
        expect.any(Function)
      );
    });

    test("listResources handler forwards to client", async () => {
      const serverCapabilities = { resources: {} };

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      const listResourcesHandler = (
        mockServer.setRequestHandler as jest.Mock
      ).mock.calls.find((call: any[]) => call[0] === "resources/list")?.[1];

      expect(listResourcesHandler).toBeDefined();

      const listArgs = { params: { cursor: "test" } };
      const result = await listResourcesHandler(listArgs);

      expect(mockClient.listResources).toHaveBeenCalledWith(listArgs.params);
      expect(result).toEqual({
        resources: [{ name: "Test Resource", uri: "test://resource" }],
      });
    });

    test("readResource handler forwards to client", async () => {
      const serverCapabilities = { resources: {} };

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      const readResourceHandler = (
        mockServer.setRequestHandler as jest.Mock
      ).mock.calls.find((call: any[]) => call[0] === "resources/read")?.[1];

      expect(readResourceHandler).toBeDefined();

      const readArgs = { params: { uri: "test://resource" } };
      const result = await readResourceHandler(readArgs);

      expect(mockClient.readResource).toHaveBeenCalledWith(readArgs.params);
      expect(result).toEqual({
        contents: [{ text: "Resource content", type: "text" }],
      });
    });

    test("subscribe handler forwards to client", async () => {
      const serverCapabilities = { resources: { subscribe: true } };

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      const subscribeHandler = (
        mockServer.setRequestHandler as jest.Mock
      ).mock.calls.find(
        (call: any[]) => call[0] === "resources/subscribe"
      )?.[1];

      expect(subscribeHandler).toBeDefined();

      const subscribeArgs = { params: { uri: "test://resource" } };
      const result = await subscribeHandler(subscribeArgs);

      expect(mockClient.subscribeResource).toHaveBeenCalledWith(
        subscribeArgs.params
      );
      expect(result).toEqual({});
    });

    test("resource updated notification forwards to client", async () => {
      const serverCapabilities = { resources: { subscribe: true } };

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      const updateHandler = (
        mockServer.setNotificationHandler as jest.Mock
      ).mock.calls.find(
        (call: any[]) => call[0] === "notifications/resources/updated"
      )?.[1];

      expect(updateHandler).toBeDefined();

      const updateArgs = {
        method: "notifications/resources/updated",
        params: { uri: "test://resource" },
      };
      await updateHandler(updateArgs);

      expect(mockClient.notification).toHaveBeenCalledWith(updateArgs);
    });
  });

  describe("Tools Capabilities", () => {
    test("sets up tool handlers when tools capability is present", async () => {
      const serverCapabilities = { tools: {} };

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      expect(mockServer.setRequestHandler).toHaveBeenCalledWith(
        "tools/call",
        expect.any(Function)
      );
      expect(mockServer.setRequestHandler).toHaveBeenCalledWith(
        "tools/list",
        expect.any(Function)
      );
    });

    test("callTool handler forwards to client", async () => {
      const serverCapabilities = { tools: {} };

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      const callToolHandler = (
        mockServer.setRequestHandler as jest.Mock
      ).mock.calls.find((call: any[]) => call[0] === "tools/call")?.[1];

      expect(callToolHandler).toBeDefined();

      const toolArgs = { params: { arguments: {}, name: "test-tool" } };
      const result = await callToolHandler(toolArgs);

      expect(mockClient.callTool).toHaveBeenCalledWith(toolArgs.params);
      expect(result).toEqual({
        content: [{ text: "Tool response", type: "text" }],
      });
    });

    test("listTools handler forwards to client", async () => {
      const serverCapabilities = { tools: {} };

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      const listToolsHandler = (
        mockServer.setRequestHandler as jest.Mock
      ).mock.calls.find((call: any[]) => call[0] === "tools/list")?.[1];

      expect(listToolsHandler).toBeDefined();

      const listArgs = { params: { cursor: "test" } };
      const result = await listToolsHandler(listArgs);

      expect(mockClient.listTools).toHaveBeenCalledWith(listArgs.params);
      expect(result).toEqual({
        tools: [{ description: "Test tool", name: "test-tool" }],
      });
    });
  });

  describe("Completion Capability", () => {
    test("always sets up completion handler", async () => {
      const serverCapabilities = {};

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      expect(mockServer.setRequestHandler).toHaveBeenCalledWith(
        "completion/complete",
        expect.any(Function)
      );
    });

    test("complete handler forwards to client", async () => {
      const serverCapabilities = {};

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      const completeHandler = (
        mockServer.setRequestHandler as jest.Mock
      ).mock.calls.find(
        (call: any[]) => call[0] === "completion/complete"
      )?.[1];

      expect(completeHandler).toBeDefined();

      const completeArgs = {
        params: {
          argument: { name: "arg", value: "test-value" },
          ref: { name: "test", type: "ref/prompt" as const },
        },
      };
      const result = await completeHandler(completeArgs);

      expect(mockClient.complete).toHaveBeenCalledWith(completeArgs.params);
      expect(result).toEqual({
        completion: {
          hasMore: false,
          total: 1,
          values: ["test completion"],
        },
      });
    });
  });

  describe("getClient Parameter", () => {
    test("uses getClient function when provided", async () => {
      const alternateClient = {
        ...mockClient,
        listTools: jest.fn(async () => ({
          tools: [{ name: "alternate-tool" }],
        })),
      };

      const getClient = jest.fn().mockReturnValue(alternateClient) as jest.Mock<
        () => Client
      >;

      await proxyServer({
        client: mockClient,
        getClient,
        server: mockServer,
        serverCapabilities: { tools: {} },
      });

      const listToolsHandler = (
        mockServer.setRequestHandler as jest.Mock
      ).mock.calls.find((call: any[]) => call[0] === "tools/list")?.[1];

      const result = await listToolsHandler({ params: {} });

      expect(getClient).toHaveBeenCalled();
      expect(alternateClient.listTools).toHaveBeenCalled();
      expect(mockClient.listTools).not.toHaveBeenCalled();
      expect(result).toEqual({ tools: [{ name: "alternate-tool" }] });
    });

    test("falls back to original client when getClient returns null", async () => {
      const getClient = jest.fn().mockReturnValue(null) as unknown as jest.Mock<
        () => Client
      >;

      await proxyServer({
        client: mockClient,
        getClient,
        server: mockServer,
        serverCapabilities: { tools: {} },
      });

      const listToolsHandler = (
        mockServer.setRequestHandler as jest.Mock
      ).mock.calls.find((call: any[]) => call[0] === "tools/list")?.[1];

      await listToolsHandler({ params: {} });

      expect(getClient).toHaveBeenCalled();
      expect(mockClient.listTools).toHaveBeenCalled();
    });

    test("falls back to original client when getClient is not provided", async () => {
      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities: { tools: {} },
      });

      const listToolsHandler = (
        mockServer.setRequestHandler as jest.Mock
      ).mock.calls.find((call: any[]) => call[0] === "tools/list")?.[1];

      await listToolsHandler({ params: {} });

      expect(mockClient.listTools).toHaveBeenCalled();
    });
  });

  describe("Complex Capability Combinations", () => {
    test("handles all capabilities enabled", async () => {
      const serverCapabilities = {
        logging: {},
        prompts: {},
        resources: { subscribe: true },
        tools: {},
      };

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      // Should set up all handlers
      expect(mockServer.setRequestHandler).toHaveBeenCalledTimes(10); // All request handlers
      expect(mockServer.setNotificationHandler).toHaveBeenCalledTimes(2); // Logging + resource updates
      expect(mockClient.setNotificationHandler).toHaveBeenCalledTimes(1); // Logging
    });

    test("handles no capabilities", async () => {
      const serverCapabilities = {};

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      // Should only set up completion handler
      expect(mockServer.setRequestHandler).toHaveBeenCalledTimes(1);
      expect(mockServer.setNotificationHandler).toHaveBeenCalledTimes(0);
      expect(mockClient.setNotificationHandler).toHaveBeenCalledTimes(0);
    });

    test("handles resources without subscribe capability", async () => {
      const serverCapabilities = { resources: {} };

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      // Should set up basic resource handlers but not subscription handlers
      expect(mockServer.setRequestHandler).toHaveBeenCalledWith(
        "resources/list",
        expect.any(Function)
      );
      expect(mockServer.setRequestHandler).not.toHaveBeenCalledWith(
        "resources/subscribe",
        expect.any(Function)
      );
    });

    test("handles resources with subscribe disabled", async () => {
      const serverCapabilities = { resources: { subscribe: false } };

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      // Should not set up subscription handlers
      expect(mockServer.setNotificationHandler).not.toHaveBeenCalledWith(
        "notifications/resources/updated",
        expect.any(Function)
      );
    });
  });

  describe("Error Handling", () => {
    test("handles client method failures gracefully", async () => {
      const error = new Error("Client method failed");
      (mockClient.listTools as jest.Mock).mockImplementation(async () => {
        throw error;
      });

      const serverCapabilities = { tools: {} };

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      const listToolsHandler = (
        mockServer.setRequestHandler as jest.Mock
      ).mock.calls.find((call: any[]) => call[0] === "tools/list")?.[1];

      await expect(listToolsHandler({ params: {} })).rejects.toThrow(
        "Client method failed"
      );
    });

    test("handles notification failures gracefully", async () => {
      const error = new Error("Notification failed");
      (mockClient.notification as jest.Mock).mockImplementation(async () => {
        throw error;
      });

      const serverCapabilities = { logging: {} };

      await proxyServer({
        client: mockClient,
        server: mockServer,
        serverCapabilities,
      });

      const serverLogHandler = (
        mockServer.setNotificationHandler as jest.Mock
      ).mock.calls.find(
        (call: any[]) => call[0] === "notifications/message"
      )?.[1];

      const logArgs = {
        method: "notifications/message",
        params: { level: "info", message: "test" },
      };
      await expect(serverLogHandler(logArgs)).rejects.toThrow(
        "Notification failed"
      );
    });
  });
});
