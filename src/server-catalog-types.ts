import type {
  ListPromptsResult,
  ListResourcesResult,
  ListResourceTemplatesResult,
  ListToolsResult,
} from "@modelcontextprotocol/server";

export interface ServerCatalog {
  prompts: ListPromptsResult;
  resources: ListResourcesResult;
  resourceTemplates: ListResourceTemplatesResult;
  tools: ListToolsResult;
}
