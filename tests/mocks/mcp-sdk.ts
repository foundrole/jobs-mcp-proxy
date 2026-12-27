/**
 * Comprehensive mocks for @modelcontextprotocol/client and @modelcontextprotocol/server
 */

import { jest } from "bun:test";

// Mock transport classes - ensure they behave like constructors
export const StdioServerTransport = jest.fn().mockImplementation(function (
  this: any,
  ...args: any[]
) {
  const instance = {
    close: jest.fn<() => Promise<void>>().mockResolvedValue(undefined),
    send: jest.fn<() => Promise<void>>().mockResolvedValue(undefined),
    start: jest.fn<() => Promise<void>>().mockResolvedValue(undefined),
  };

  // Assign instance to this if called with new
  if (this instanceof StdioServerTransport) {
    Object.assign(this as object, instance);
    return this;
  }

  return instance;
});

export const StreamableHTTPClientTransport = jest
  .fn()
  .mockImplementation(function (this: any, ...args: any[]) {
    const instance = {
      close: jest.fn<() => Promise<void>>().mockResolvedValue(undefined),
      send: jest.fn<() => Promise<void>>().mockResolvedValue(undefined),
      start: jest.fn<() => Promise<void>>().mockResolvedValue(undefined),
    };

    // Assign instance to this if called with new
    if (this instanceof StreamableHTTPClientTransport) {
      Object.assign(this as object, instance);
      return this;
    }

    return instance;
  });

// Mock client class - use constructor function format
export const Client = jest.fn().mockImplementation(function (
  this: any,
  ...args: any[]
) {
  const instance = {
    callTool: jest.fn<any>().mockResolvedValue({
      content: [
        {
          text: "Mock tool response",
          type: "text",
        },
      ],
    }),
    complete: jest.fn<any>().mockResolvedValue({
      completion: {
        hasMore: false,
        total: 0,
        values: [],
      },
    }),
    connect: jest.fn<any>().mockResolvedValue(undefined),
    disconnect: jest.fn<any>().mockResolvedValue(undefined),
    getPrompt: jest.fn<any>().mockResolvedValue({
      messages: [],
    }),
    getServerCapabilities: jest.fn<any>().mockReturnValue({
      logging: {},
      prompts: {},
      resources: {
        subscribe: true,
      },
      tools: {},
    }),
    getServerVersion: jest.fn<any>().mockReturnValue({
      name: "test-server",
      version: "1.0.0",
    }),
    listPrompts: jest.fn<any>().mockResolvedValue({
      prompts: [],
    }),
    listResources: jest.fn<any>().mockResolvedValue({
      resources: [],
    }),
    listResourceTemplates: jest.fn<any>().mockResolvedValue({
      resourceTemplates: [],
    }),
    listTools: jest.fn<any>().mockResolvedValue({
      tools: [
        {
          description: "Test tool for mocking",
          inputSchema: {
            properties: {},
            type: "object",
          },
          name: "test-tool",
        },
      ],
    }),
    notification: jest.fn<any>().mockResolvedValue(undefined),
    readResource: jest.fn<any>().mockResolvedValue({
      contents: [],
    }),
    setNotificationHandler: jest.fn<any>(),
    subscribeResource: jest.fn<any>().mockResolvedValue({}),
    unsubscribeResource: jest.fn<any>().mockResolvedValue({}),
  };

  // Assign instance to this if called with new
  if (this instanceof Client) {
    Object.assign(this as object, instance);
    return this;
  }

  return instance;
});

// Mock server class - use constructor function format
export const Server = jest.fn().mockImplementation(function (
  this: any,
  ...args: any[]
) {
  const instance = {
    close: jest.fn<() => Promise<void>>().mockResolvedValue(undefined),
    connect: jest.fn<any>().mockResolvedValue(undefined),
    notification: jest.fn<any>().mockResolvedValue(undefined),
    setNotificationHandler: jest.fn<any>(),
    setRequestHandler: jest.fn<any>(),
  };

  // Assign instance to this if called with new
  if (this instanceof Server) {
    Object.assign(this as object, instance);
    return this;
  }

  return instance;
});
