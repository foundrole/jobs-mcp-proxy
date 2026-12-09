# AGENTS.md - Jobs MCP Proxy Project Development Rules

This document defines the comprehensive rules and guidelines for working with the jobs-mcp-proxy project. Always follow these rules when contributing to or maintaining this codebase.

## Project Overview

The jobs-mcp-proxy project is a **stdio → Streamable HTTP bridge** for the FoundRole MCP server: it lets stdio-only MCP clients (LM Studio, Perplexity, older editors) talk to `https://www.foundrole.com/mcp`, including the OAuth sign-in flow. It is published to npm as `@foundrole/ai-job-search-mcp` and listed in the official MCP Registry; the repo's README doubles as FoundRole's public MCP documentation and SEO anchor on GitHub.

- **MCP SDK Version**: @modelcontextprotocol/sdk (see `package.json` for the pinned version; protocol version is negotiated by the SDK on connect)
- **Transport**: stdio on the client side, Streamable HTTP to the FoundRole endpoint
- **Primary Function**: bridge stdio clients to the remote FoundRole MCP server
- **Code Quality**: Strict TypeScript, comprehensive linting, and modern development tooling
- **Development**: Hot reload and comprehensive development environment

## Table of Contents

1. [Package Manager](#package-manager)
2. [Available Scripts](#available-scripts)
3. [Development Workflow](#development-workflow)
4. [Code Quality Standards](#code-quality-standards)
5. [Project Structure](#project-structure)
6. [TypeScript Configuration](#typescript-configuration)
7. [Import/Export Standards](#importexport-standards)
8. [JSON Formatting Rules](#json-formatting-rules)
9. [MCP Server Development](#mcp-server-development)
10. [Environment Setup](#environment-setup)
11. [Build and Deployment](#build-and-deployment)
12. [Git Workflow](#git-workflow)
13. [Troubleshooting](#troubleshooting)

## Package Manager

**ALWAYS use Yarn instead of npm or node directly for all package management operations.**

```bash
# ✅ Correct
yarn install
yarn add package-name
yarn remove package-name
yarn dev
yarn build

# ❌ Incorrect
npm install
npm run dev
node src/index.ts
```

## Available Scripts

The project provides several yarn scripts defined in `package.json`. Always use these scripts instead of running commands directly.

### Development Commands

```bash
# Start development server with hot reload
yarn dev

# Start development with debugging
yarn dev:debug

# Build the project for production
yarn build

# Start the production server
yarn start
```

### Code Quality Commands

```bash
# Check for linting errors
yarn lint

# Fix auto-fixable linting errors
yarn lint:fix

# Check if files are properly formatted
yarn prettier:check

# Format all files automatically
yarn prettier:write

# Run TypeScript type checking
yarn type-check
```

### Pull Request Commands

```bash
# Create a pull request with auto-generated title and body from last commit
yarn pr:create

# Open the current branch's pull request in browser
yarn pr:open
```

## Development Workflow

### Starting Development

1. Install dependencies:

   ```bash
   yarn install
   ```

2. Set up environment variables (if needed):

   ```bash
   # Set MCP_TARGET_URL to your hosted MCP server
   export MCP_TARGET_URL=http://localhost:3002/mcp
   ```

3. Start development server:

   ```bash
   yarn dev
   ```

### Before Committing Code

Always run these commands before committing:

```bash
# Fix linting issues
yarn lint:fix

# Format code
yarn prettier:write

# Check types
yarn type-check

# Build to verify compilation
yarn build
```

### Adding New Features

1. Create new files following the project structure
2. Follow TypeScript and ESLint rules
3. Add proper types and interfaces
4. Test your changes
5. Run linting and formatting
6. Commit with descriptive messages
7. Create pull request: `yarn pr:create`
8. Open pull request in browser: `yarn pr:open`

## Code Quality Standards

### ESLint Rules

This project uses strict TypeScript ESLint rules. Always follow these rules:

#### Import/Export Standards

- **Consistent Type Imports**: Always use `import type` for type-only imports

  ```typescript
  // ✅ Correct
  import type { McpProxy } from "mcp-proxy";
  import { createProxy } from "mcp-proxy";

  // ❌ Incorrect
  import { McpProxy, createProxy } from "mcp-proxy";
  ```

#### Import Sorting (Perfectionist Plugin)

Imports must be sorted in this exact order:

1. Side-effect imports
2. Built-in modules and types
3. External dependencies and types
4. Parent directory imports and types
5. Sibling/index imports and types
6. Style imports
7. Object imports

```typescript
// ✅ Correct import order
import "dotenv/config";

import type { Request, Response } from "express";
import express from "express";

import type { Config } from "~/types";
import { logger } from "~/utils";

import type { ProxyConfig } from "./config";
import { validateConfig } from "./validator";
```

#### Restricted Imports

- **Lodash is forbidden**: Do not import from `lodash` or `lodash/fp`
- Use native JavaScript methods or create utility functions instead

```typescript
// ❌ Forbidden
import { map, filter } from "lodash";
import { map } from "lodash/fp";

// ✅ Correct
const result = data.map((item) => item.name).filter((name) => name.length > 0);
```

#### Code Style Rules

- Always use parentheses around single parameters in arrow functions
- Always use curly braces for control structures
- Template expressions are restricted but numbers are allowed

### Prettier Formatting

Follow the configuration from `.prettierrc`:

#### Core Settings

- **Print Width**: 80 characters maximum line length
- **Tab Width**: 2 spaces for indentation
- **Trailing Comma**: ES5 style (adds trailing commas where valid in ES5)
- **Bracket Same Line**: Put the `>` of a multi-line JSX element at the end of the last line
- **End of Line**: LF (Unix-style line endings)

#### Formatting Examples

```typescript
// ✅ Correct (ES5 trailing commas)
const config = {
  targetUrl: "http://localhost:3002/mcp",
  stdio: true,
};

const args = ["arg1", "arg2"];

// ✅ Correct (2 spaces indentation)
function startProxy() {
  if (condition) {
    doSomething();
  }
}
```

## Project Structure

### Source Code (`src/`)

- **`src/index.ts`** - Main application entry point and proxy setup
- **`src/types/`** - Custom type definitions (if needed)
- **`src/config/`** - Configuration files (if needed)
- **`src/utils/`** - Utility functions (if needed)

### Configuration Files

- **`tsconfig.json`** - TypeScript configuration
- **`eslint.config.js`** - ESLint configuration
- **`.prettierrc`** - Prettier configuration
- **`package.json`** - Project dependencies and scripts
- **`.nvmrc`** - Node.js version specification
- **`.husky/pre-commit`** - Pre-commit hook script

### File Naming Conventions

#### TypeScript Files

- Use `.ts` extension for TypeScript files
- Use kebab-case for file names: `proxy-config.ts`
- Use PascalCase for class names: `ProxyServer.ts`

#### Configuration Files

- Use standard configuration file names: `tsconfig.json`, `eslint.config.js`
- Use dot-prefixed files for tool configurations: `.prettierrc`, `.gitignore`

## TypeScript Configuration

### Path Mapping

The project uses path mapping for clean imports:

```typescript
// ✅ Correct - Using path mapping
import { config } from "~/config";
import type { ServerOptions } from "~/types";

// ❌ Incorrect - Relative imports for project files
import { config } from "../config";
```

### Module Resolution

- **Module**: ESNext
- **Module Resolution**: Bundler
- **Target**: ES2022
- **Base URL**: `./src`

### Strict Type Checking

The project uses strict TypeScript settings:

- `strict: true`
- `noImplicitAny: true`
- `noImplicitReturns: true`
- `noUncheckedIndexedAccess: true`
- `strictNullChecks: true`

Always provide explicit types and handle null/undefined cases properly.

## Import/Export Standards

### Import Order

Follow the strict import order defined in the ESLint configuration:

1. Side-effect imports
2. Built-in modules
3. External dependencies
4. Internal modules (using path mapping)
5. Relative imports
6. Style imports

### Type Imports

Always use `import type` for type-only imports:

```typescript
// ✅ Correct
import type { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

// ❌ Incorrect
import {
  Server,
  StdioServerTransport,
} from "@modelcontextprotocol/sdk/server/index.js";
```

### Export Sorting

- All exports must be sorted alphabetically
- Use named exports over default exports when possible

### Interface Sorting

Interface properties must be sorted in this order:

1. Required properties
2. Optional properties
3. Required methods
4. Optional methods
5. Required multiline properties
6. Optional multiline properties
7. Required index signatures
8. Optional index signatures

## JSON Formatting Rules

This project enforces strict JSON formatting rules using `eslint-plugin-jsonc`:

### Key Rules

- **Sort Keys**: All object keys must be sorted alphabetically
- **Object Property Newlines**: Each object property must be on its own line
- **No Unicode Codepoint Escapes**: Do not use Unicode codepoint escapes
- **No Useless Escapes**: Do not escape characters unnecessarily

### Example

```json
// ✅ Correct
{
  "description": "A basic MCP stdio server",
  "name": "jobs-mcp-proxy",
  "version": "1.0.0"
}

// ❌ Incorrect
{
  "version": "1.0.0",
  "name": "jobs-mcp-proxy", "description": "A basic MCP stdio server"
}
```

## MCP Server Development

This project implements a basic MCP stdio server using the @modelcontextprotocol/sdk that provides a foundation for building MCP applications.

### MCP Server Architecture

#### Core Components

1. **Main Entry Point** (`src/index.ts`) - MCP server initialization and startup
2. **@modelcontextprotocol/sdk** - Official MCP SDK for server implementation
3. **Environment Configuration** - Basic server configuration

#### MCP Server Implementation

The current implementation provides a basic MCP server using the official SDK:

```typescript
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

// ✅ Current implementation - Basic MCP server
const server = new Server(
  {
    name: "jobs-mcp-proxy",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
```

### Configuration

#### Environment Variables

- **MCP_TARGET_URL**: Currently logged but not used in implementation
- Default: `http://localhost:3002/mcp`

#### Server Options

```typescript
interface ServerInfo {
  name: string; // Server name
  version: string; // Server version
}

interface ServerCapabilities {
  tools: {}; // Tool capabilities (empty in basic implementation)
}
```

### Extending the Server

#### 1. Adding Tools

To extend this basic server with actual MCP tools:

```typescript
// Add tool registration
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  // Tool implementation logic
  return {
    content: [
      {
        type: "text",
        text: "Tool response",
      },
    ],
  };
});
```

#### 2. Adding Resources

```typescript
server.setRequestHandler(ListResourcesRequestSchema, async () => {
  return {
    resources: [
      // Resource definitions
    ],
  };
});
```

#### 3. Error Handling

- Handle server startup errors gracefully
- Log connection issues appropriately
- Exit cleanly on failure

#### 4. Development

- Use hot reload for development
- Provide debugging options
- Maintain clean logging

### Development Commands

```bash
# Start development server
yarn dev

# Start with debugging
yarn dev:debug

# Build for production
yarn build

# Start production server
yarn start
```

### Testing the Server

Test your MCP server with MCP clients:

```bash
# Start the server
yarn dev

# Connect MCP client to the server stdio interface
# The server will accept MCP protocol messages via stdin/stdout
```

### Troubleshooting Server Issues

#### Common Problems

1. **Server Startup Errors**: Check TypeScript compilation and dependencies
2. **Transport Issues**: Ensure stdio transport is properly configured
3. **Client Connection**: Verify client is using MCP protocol correctly
4. **Message Handling**: Check request/response message formatting

#### Debug Logging

Enable debug logging for server operations:

```typescript
console.error(`Starting MCP stdio proxy, forwarding to: ${targetUrl}`);
console.error("MCP proxy server started successfully");
```

#### Health Checks

Monitor server status:

```bash
# Verify server startup
yarn dev

# Check server process
ps aux | grep node
```

## Environment Setup

### Node.js Version

- Use the Node.js version required by `engines` in `package.json`, which matches `.nvmrc`

### Package Manager

- Use Yarn as the package manager
- Lock file: `yarn.lock`

### Environment Variables

- Use `.env` file for environment variables (ignored by git)
- Never commit sensitive information
- Set `MCP_TARGET_URL` if extending the server for proxy functionality

## Build and Deployment

### Build Process

1. Run `yarn build` to compile TypeScript
2. Output goes to `dist/` directory
3. Generated files are excluded from linting

### Production Deployment

```bash
# Build for production
yarn build

# Start production server
yarn start
```

### Docker Support (if needed)

- Can be containerized for deployment
- Use multi-stage build for smaller images
- Include environment variable configuration

## Releasing & MCP Registry Publishing

This package is published to **npm** (`@foundrole/ai-job-search-mcp`) and listed
in the **official MCP Registry** (`registry.modelcontextprotocol.io`) as
`io.github.foundrole/jobs-mcp-proxy`. From there the GitHub MCP Registry and
PulseMCP read the record, and Glama indexes the repository, so publishing
`server.json` to the registry is the release step for those three. Smithery shut
down its proxy and hosting on October 31, 2026 and is not a distribution channel.
mcp.so does not read the registry record and needs its own submission.

### Identity rule — releases happen ONLY as the FoundRole bot (FoundRoleApp)

GitHub attributes a push — and any Action it triggers — to whoever owns the
credentials used for the push, **regardless of the git author/committer**. So a
plain `git push --follow-tags` from a maintainer's machine publishes the release
tag, and the registry Action, under that **human's** account. That must never
happen for this repo.

- **NEVER** run `git push` / `git push --tags` by hand to release. The local
  `origin` remote is the human's SSH/`gh` identity.
- **NEVER** create the GitHub Release with `gh release create`. The `gh` CLI has
  no bot login — it is always the human operator, and the release author is
  permanent once published. `scripts/release.mjs` creates it over the REST API
  with `GH_BOT_TOKEN` instead, and aborts if the API reports any author other
  than `GH_BOT_USERNAME`.
- Push release tags **only** via `npm run release` (`scripts/release.mjs`), which
  pushes over `https://x-access-token:<GH_BOT_TOKEN>@github.com/...` so the push,
  the tag, the Release, and the publish-mcp Action are all attributed to
  FoundRoleApp. It also forces the bot git identity (`GH_BOT_EMAIL`, a
  `@users.noreply.github.com` address — a private `dev@foundrole.com`-style email
  is rejected by GitHub push privacy protection).
- Bot creds live in `ai-pipelines/.env` (`GH_BOT_TOKEN` classic PAT with `repo` +
  `workflow`, `GH_BOT_USERNAME`, `GH_BOT_EMAIL`).

### Release flow

```bash
# 0. Refresh the bundled server catalog. Until the user signs in, the stdio
#    bridge answers tools/list, prompts/list, resources/list and
#    resources/templates/list from src/server-catalog.ts, so hosts and
#    directories (Glama's build check among them) see the whole server before
#    any sign-in. The script signs in through the browser once, lists all four
#    from the MCP server at the given URL (one running the code that is
#    deployed) and rewrites the file. Commit the result with the version bump.
npm run snapshot:catalog -- <mcp-server-url>

# 1. Publish the npm package FIRST. The registry validates that the npm package
#    already exists at the release version, and reads two fields from the
#    PUBLISHED package.json (see gates below). A human with npm access to the
#    @foundrole scope runs this:
npm version patch        # or minor/major — bumps package.json; the `version`
                         # hook runs scripts/sync-server-json.js to keep
                         # server.json's version in lockstep, then `git add`s it
npm run publish:npm

# 2. Push the matching tag AND create the GitHub Release AS THE BOT. Publishing
#    the Release is what triggers the publish-mcp workflow. Pass the exact
#    version step 1 published — the script sees the version commit and tag
#    already exist and skips the bump:
GH_BOT_TOKEN=… GH_BOT_USERNAME=FoundRoleApp GH_BOT_EMAIL=…@users.noreply.github.com \
  npm run release <x.y.z>
```

`scripts/release.mjs` bumps the version only when `package.json` is not already
at `<x.y.z>` with a `v<x.y.z>` tag (a keyword like `patch` always bumps), pushes the branch + tag
as the bot, then POSTs the GitHub Release with the same token — notes are the
commit subjects between the previous tag and this one, plus a compare link. The
`release: published` event fires `.github/workflows/publish-mcp.yml`, which runs
`mcp-publisher login github-oidc && mcp-publisher publish`. github-oidc verifies
the `io.github.foundrole/*` namespace against the repo owner — no secrets needed,
but the workflow must run from a repo under the `foundrole` org.

The workflow deliberately does **not** listen on `push: tags` as well. The script
pushes the tag and then creates the release, so both triggers would publish the
same version to the registry twice.

### Registry validation gates (all must pass or `mcp-publisher publish` fails)

1. **`server.json` `description` ≤ 100 chars.** Longer values fail with HTTP 422
   `expected length <= 100`. (README / `package.json` description can be longer;
   `server.json` cannot.)
2. **npm package must already be published** at the release version, or HTTP 400
   "NPM package not found". Hence npm publish before `npm run release`.
3. **`mcpName` in the PUBLISHED `package.json`** must equal the server name
   (`io.github.foundrole/jobs-mcp-proxy`), or HTTP 400 "missing required
   'mcpName' field". This is the npm-side ownership link. Changing it requires a
   new npm release so the field reaches the registry.

### Files involved

- `server.json` — registry manifest (schema `2025-12-11`). Hybrid: `remotes`
  (streamable-http → `https://www.foundrole.com/mcp`) + `packages` (npm, stdio).
  Keys are kept alphabetical (eslint `jsonc/sort-keys`).
- `package.json` — `mcpName` field (registry ownership), `version` lifecycle hook.
- `scripts/sync-server-json.js` — copies the npm version into `server.json`.
- `scripts/release.mjs` — bot-only tag push + GitHub Release (`npm run release`).
- `.github/workflows/publish-mcp.yml` — release-triggered registry publish.
- `.mcpregistry*` tokens are gitignored.
- `plugin.json` + `mcp_config.json` + `skills/` — the Antigravity plugin
  (`agy plugin install https://github.com/foundrole/jobs-mcp-proxy`). Check it with
  `agy plugin validate .`; the only expected warnings are the files other hosts read
  (`.mcp.json`, `mcp.json`, `AGENTS.md`, `GEMINI.md`). `name` stays lowercase
  kebab-case, or the marketplace refuses it.
- `skills/` is a real copy of `claude-plugin/skills/`, not a symlink: git on Windows
  checks a symlink out as a text file and the skills would vanish. Edit
  `claude-plugin/skills/`, copy it over `skills/`; `tests/skills-copy.test.ts` fails
  while the two differ.
- `src/server-catalog.ts` and `microsoft-certification/mcptools.json` come from
  `npm run snapshot:catalog`; regenerate both whenever the server's tools change.

### Copywriting for any user-facing MCP copy (README, server.json, listings)

- **Never cite tool counts** ("11 tools", "6 tools"). Write about value and the
  pain it removes.
- The server requires **OAuth** at `initialize` — no tools are listed until
  authenticated. Never claim "works without sign-in / no auth". (No API key is
  genuinely needed — but that is not "no auth".)
- Canonical URL `https://www.foundrole.com` (www, .com — strict). English only.

## Git Workflow

### Pre-commit Hooks

- Husky is configured for pre-commit hooks
- Ensures code quality before commits
- Runs: type-check, prettier:check, lint, build

### Ignored Files

- `.gitignore` specifies ignored files
- `node_modules/`, `dist/`, `.env`, logs are ignored

### Branch Strategy

- Follow conventional commit messages
- Run quality checks before pushing

## Troubleshooting

### Common Issues

1. **Type errors**: Run `yarn type-check` and fix type issues
2. **Linting errors**: Run `yarn lint:fix` to auto-fix issues
3. **Formatting issues**: Run `yarn prettier:write` to format code
4. **Build failures**: Check TypeScript compilation errors
5. **Proxy connection issues**: Verify target URL and network connectivity

### Development Tips

- Use VS Code with TypeScript and ESLint extensions
- Enable format on save for Prettier
- Use the integrated terminal for running commands
- Check the `README.md` for additional project information
- Monitor logs for proxy connection status

### Debugging

- **Error logging**: Check console output for proxy errors
- **Network issues**: Verify target server accessibility
- **Configuration**: Validate environment variables
- **Build issues**: Check TypeScript compilation output

## Project Dependencies

### Core Dependencies

- **@modelcontextprotocol/sdk** - Official MCP protocol implementation (version pinned in `package.json`)

### Development Dependencies

- **typescript@^5.8.3** - TypeScript compiler
- **eslint@^10.14.0** - Linting with TypeScript support
- **@typescript-eslint/eslint-plugin@^8.36.0** - TypeScript ESLint plugin
- **@typescript-eslint/parser@^8.36.0** - TypeScript ESLint parser
- **prettier@^3.6.1** - Code formatting
- **eslint-config-prettier@^10.1.5** - Prettier ESLint config
- **eslint-plugin-perfectionist@^5.13.0** - Import sorting
- **eslint-plugin-jsonc@^3.4.2** - JSON linting
- **husky@^9.1.7** - Git hooks
- **nodemon@^3.1.10** - Development server
- **tsx@^4.19.2** - TypeScript execution
- **tsc-alias@1.9.10** - TypeScript path mapping

## Important Reminders

**Basic MCP stdio server** foundation for building MCP applications.

### Development Standards

1. **Always use Yarn** - Never use npm or node directly for package management
2. **Run comprehensive quality checks** - Always run linting, formatting, and type checking before committing
3. **Follow TypeScript strict mode** - Provide explicit types and handle null/undefined cases
4. **Use path mapping** - Import using `~/*` instead of relative paths for consistency
5. **Keep it simple** - Focus on basic MCP server functionality

### Code Standards and Formatting

6. **Follow import sorting** - Use the perfectionist plugin rules for import order
7. **Sort JSON keys** - All JSON objects must have alphabetically sorted keys
8. **Use consistent formatting** - Follow Prettier rules for 80-character lines and 2-space indentation

### MCP Server Development Requirements

9. **Handle errors gracefully** - Implement proper error handling for server operations
10. **Maintain simplicity** - Keep server logic minimal and focused on core functionality
11. **Follow MCP protocol** - Ensure compliance with MCP specification
12. **Test server functionality** - Verify server startup and basic protocol handling

## Quality Assurance Checklist

Before committing any changes, ensure:

### Code Quality Requirements

- [ ] `yarn lint:fix` passes without errors (ESLint compliance)
- [ ] `yarn prettier:write` has been run (formatting consistency)
- [ ] `yarn type-check` passes without errors (TypeScript strict mode)
- [ ] `yarn build` succeeds (compilation verification)

### Code Standards Requirements

- [ ] All imports are sorted correctly (perfectionist plugin)
- [ ] All JSON files have sorted keys (alphabetical order)
- [ ] TypeScript strict mode compliance (no implicit any)
- [ ] Proper error handling and logging

### MCP Server Requirements

- [ ] Server startup and error handling tested
- [ ] MCP protocol compliance verified
- [ ] Server capabilities properly defined
- [ ] Environment variable configuration documented

Always follow these workflows to maintain code quality, simplicity, and reliable MCP server functionality.
