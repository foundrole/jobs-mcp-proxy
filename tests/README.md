# Testing Strategy and Documentation

## Overview

This document provides comprehensive testing strategy, implementation details, and best practices for the jobs-mcp-proxy project. The testing framework ensures thorough validation of MCP proxy functionality while maintaining code quality and reliability.

## Table of Contents

1. [Testing Framework Setup](#testing-framework-setup)
2. [Test Structure and Organization](#test-structure-and-organization)
3. [Testing Strategy](#testing-strategy)
4. [Test Categories](#test-categories)
5. [Running Tests](#running-tests)
6. [Code Coverage](#code-coverage)
7. [Best Practices](#best-practices)
8. [Troubleshooting](#troubleshooting)
9. [Adding New Tests](#adding-new-tests)

## Testing Framework Setup

Tests run on `bun test` with the Jest-compatible API from `bun:test`. No other
test packages are installed.

- **`bunfig.toml`**, section `[test]`: the test directory and the setup file
- **`tests/tsconfig.json`**: types for the tests, checked by `bun run type-check`

### Test Setup (`tests/setup.ts`)

The setup file provides:

- Environment variable isolation
- Console method mocking
- Custom matchers
- Global test utilities

## Test Structure and Organization

### Directory Structure

```
tests/
├── setup.ts                 # Global test setup and configuration
├── types/
│   └── matchers.d.ts        # Custom matcher type definitions
├── utils/
│   └── test-helpers.ts      # Reusable test utilities and helpers
├── basic.test.ts            # Basic functionality verification
├── config.test.ts           # Configuration functionality tests
├── comprehensive.test.ts    # Complete test suite (all functionality)
├── proxy-config.test.ts     # ProxyConfig specific tests
├── proxy-server.test.ts     # Server integration tests
├── error-handling.test.ts   # Error scenarios and edge cases
├── main-execution.test.ts   # Main function and script execution tests
└── README.md               # This documentation
```

### File Naming Conventions

- **`*.test.ts`**: Test files
- **`*.d.ts`**: TypeScript type definitions
- **`test-helpers.ts`**: Utility functions and mock helpers
- **`setup.ts`**: Global test configuration

## Testing Strategy

### 1. **Unit Testing**

Tests individual functions and components in isolation:

- `getProxyConfig()` function
- Configuration parsing logic
- Environment variable handling
- Boolean conversion logic

### 2. **Integration Testing**

Tests interaction between components:

- MCP proxy server startup
- Configuration + server integration
- Environment to proxy workflow

### 3. **Error Handling Testing**

Validates error scenarios:

- Network failures (DNS, timeout, connection refused)
- Invalid configurations
- Server startup failures
- Error propagation and logging

### 4. **Edge Case Testing**

Tests boundary conditions:

- Empty/undefined environment variables
- Very long URLs
- Special characters in URLs
- Malformed inputs

### 5. **Mock Testing**

Uses `jest.mock` for external dependencies:

- `mcp-proxy` library
- Console methods
- Process environment
- File system operations

## Test Categories

### Configuration Tests (`config.test.ts`, `proxy-config.test.ts`)

**Coverage:**

- Default configuration values
- Environment variable parsing
- URL validation
- Debug mode logic
- Configuration immutability
- Edge cases and special characters

**Key Test Cases:**

```typescript
// Default configuration
expect(getProxyConfig()).toEqual({
  debugMode: false,
  targetUrl: "https://www.foundrole.com/mcp",
});

// Custom configuration
process.env.MCP_TARGET_URL = "http://localhost:3002/mcp";
expect(getProxyConfig()).toEqual({
  debugMode: true,
  targetUrl: "http://localhost:3002/mcp",
});
```

### Server Integration Tests (`proxy-server.test.ts`)

**Coverage:**

- Proxy server startup
- Connection handling
- Error scenarios
- Console output validation
- Server type configuration

**Key Test Cases:**

```typescript
// Successful startup
await startProxy(config);
expect(mockStartStdioServer).toHaveBeenCalledWith({
  serverType: "HTTPStream",
  url: config.targetUrl,
});

// Error handling
const error = new Error("Connection failed");
mockStartStdioServer.mockRejectedValue(error);
await expect(startProxy(config)).rejects.toThrow("Connection failed");
```

### Error Handling Tests (`error-handling.test.ts`)

**Coverage:**

- Network errors (DNS, timeout, connection refused)
- HTTP errors (404, 500)
- SSL/TLS certificate errors
- Configuration errors
- Async error handling

**Key Test Cases:**

```typescript
// DNS resolution failure
const dnsError = new Error("ENOTFOUND unknown-domain.example.com");
mockStartStdioServer.mockRejectedValue(dnsError);
await expect(startProxy(config)).rejects.toThrow("ENOTFOUND");

// Connection timeout
const timeoutError = new Error("ETIMEDOUT");
mockStartStdioServer.mockRejectedValue(timeoutError);
await expect(startProxy(config)).rejects.toThrow("ETIMEDOUT");
```

### Main Execution Tests (`main-execution.test.ts`)

**Coverage:**

- Script entry point behavior
- Process exit handling
- Command-line execution detection
- Module loading and imports
- Environment isolation

## Running Tests

### Basic Commands

```bash
# Run all tests
bun run test

# Run tests with coverage
bun run test:coverage

# Run tests in watch mode
bun run test:watch

# Run specific test file
bun test tests/config.test.ts

# Run tests matching a pattern
bun test -t "ProxyConfig"
```

### Advanced Options

```bash
# Run several files
bun test tests/proxy-server.test.ts tests/config.test.ts

# Stop at the first failure
bun test --bail

# Debug one file
bun --inspect-brk test tests/config.test.ts
```

## Code Coverage

```bash
bun run test:coverage
```

## Best Practices

### 1. **Test Organization**

- Group related tests using `describe` blocks
- Use descriptive test names that explain the scenario
- Follow the AAA pattern: Arrange, Act, Assert

```typescript
describe("ProxyConfig", () => {
  describe("getProxyConfig", () => {
    test("returns default configuration when no environment variables are set", () => {
      // Arrange
      delete process.env.MCP_TARGET_URL;

      // Act
      const config = getProxyConfig();

      // Assert
      expect(config).toEqual({
        debugMode: false,
        targetUrl: "https://www.foundrole.com/mcp",
      });
    });
  });
});
```

### 2. **Environment Isolation**

Always clean up environment variables:

```typescript
beforeEach(() => {
  process.env = { ...originalEnv };
});

afterEach(() => {
  process.env = originalEnv;
});
```

### 3. **Mock Management**

- Clear mocks between tests
- Use specific mock implementations
- Verify mock calls and arguments

```typescript
beforeEach(() => {
  jest.clearAllMocks();
  mockStartStdioServer = jest.fn();
});

// Verify specific calls
expect(mockStartStdioServer).toHaveBeenCalledWith({
  serverType: "HTTPStream",
  url: expectedUrl,
});
```

### 4. **Error Testing**

Test both successful and failure scenarios:

```typescript
// Test success case
mockStartStdioServer.mockResolvedValue(undefined);
await expect(startProxy(config)).resolves.toBeUndefined();

// Test failure case
const error = new Error("Connection failed");
mockStartStdioServer.mockRejectedValue(error);
await expect(startProxy(config)).rejects.toThrow("Connection failed");
```

### 5. **Type Safety**

Use proper TypeScript types for mocks:

```typescript
let mockStartStdioServer: Mock<(...args: any[]) => Promise<any>>;

mockStartStdioServer = jest.fn() as Mock<(...args: any[]) => Promise<any>>;
```

## Troubleshooting

### Common Issues

#### 1. **Mocks Used Before Initialization**

**Problem**: `Cannot access 'mockValue' before initialization`
**Solution**: `jest.mock` runs before the rest of the file. Declare what its
factory needs with `vi.hoisted`:

```typescript
import { jest, vi } from "bun:test";

const mockGetProxyConfig = vi.hoisted(() => jest.fn());

jest.mock("../src/config.js", () => ({
  getProxyConfig: mockGetProxyConfig,
}));
```

#### 2. **Mock Persistence**

**Problem**: Mocks affecting other tests
**Solution**: `tests/setup.ts` resets and restores every mock before each test,
so set the implementation inside `beforeEach` or the test itself.

#### 3. **Environment Variable Pollution**

**Problem**: Tests affecting each other through env vars
**Solution**: Environment isolation:

```typescript
const originalEnv = process.env;

beforeEach(() => {
  process.env = { ...originalEnv };
});

afterEach(() => {
  process.env = originalEnv;
});
```

## Adding New Tests

### 1. **Creating a New Test File**

Follow the naming convention and structure:

```typescript
/**
 * Description of what this test file covers
 */

import { describe, expect, test, beforeEach, afterEach } from "bun:test";

describe("Feature Name", () => {
  beforeEach(() => {
    // Setup for each test
  });

  afterEach(() => {
    // Cleanup after each test
  });

  describe("specific functionality", () => {
    test("should do something specific", () => {
      // Test implementation
    });
  });
});
```

### 2. **Adding Test Utilities**

Add reusable utilities to `tests/utils/test-helpers.ts`:

```typescript
export function createTestConfig(
  overrides: Partial<ProxyConfig> = {}
): ProxyConfig {
  return {
    debugMode: false,
    targetUrl: "https://www.foundrole.com/mcp",
    ...overrides,
  };
}
```

### 3. **Custom Matchers**

Add custom matchers to `tests/setup.ts`:

```typescript
expect.extend({
  toBeValidUrl(value: unknown) {
    const received = String(value);
    let pass = false;
    try {
      new URL(received);
      pass = true;
    } catch {
      pass = false;
    }

    return {
      message: () =>
        pass
          ? `Expected ${received} not to be a valid URL`
          : `Expected ${received} to be a valid URL`,
      pass,
    };
  },
});
```

### 4. **Type Definitions**

Add type definitions to `tests/types/matchers.d.ts`:

```typescript
declare module "bun:test" {
  interface Matchers<T> {
    toBeValidUrl(): void;
  }
}
```

## Test Maintenance

### Regular Tasks

1. **Review Test Performance**: Ensure tests run efficiently
2. **Update Dependencies**: Keep Bun and related packages current
3. **Refactor Common Patterns**: Extract reusable test utilities
4. **Documentation Updates**: Keep this README current

### Quality Metrics

Monitor these metrics regularly:

- Test execution time
- Coverage percentages
- Test reliability (flaky tests)
- Mock complexity
- Test maintenance overhead

## Conclusion

This comprehensive testing strategy ensures:

- **High Code Quality**: Through strict coverage requirements
- **Reliable Functionality**: Through extensive error testing
- **Maintainable Tests**: Through clear structure and documentation
- **Developer Productivity**: Through helpful utilities and clear guidelines
- **CI/CD Integration**: Through proper reporting and thresholds

The testing framework provides a solid foundation for developing and maintaining the jobs-mcp-proxy project with confidence in its reliability and quality.
