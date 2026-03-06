#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
    CallToolRequestSchema,
    ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

import { allTools } from "./tools.js";
import { handleToolCall } from "./handlers.js";

// --- Tool filtering logic ---
// Default core tools to keep context small initially
const DEFAULT_TOOLS = [
    "get_boards", "get_board", "get_lists", "get_list_cards", 
    "get_cards", "get_card", "create_card", "update_card", 
    "comment_on_card", "search"
];

function getEnabledTools(): Set<string> {
    const raw = process.env.TRELLO_ENABLED_TOOLS;
    if (!raw) return new Set(DEFAULT_TOOLS);
    return new Set(raw.split(",").map(s => s.trim()).filter(Boolean));
}
const ENABLED_TOOLS = getEnabledTools();
console.error(`Trello MCP: Enabled ${ENABLED_TOOLS.size} tools.`);
// --------------------------------

const server = new Server(
    {
        name: "trello_mcp_server",
        version: "1.1.0",
    },
    {
        capabilities: {
            tools: {},
        },
    }
);

// Define tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: allTools.filter((tool: any) => ENABLED_TOOLS.has(tool.name))
    };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args }: any = request.params;

    if (!ENABLED_TOOLS.has(name)) {
        return {
            content: [{ type: "text", text: `Error: Tool "${name}" is not enabled. Please add it to the TRELLO_ENABLED_TOOLS environment variable in your mcp config.` }],
            isError: true,
        };
    }

    try {
        const responseData = await handleToolCall(name, args);
        
        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(responseData, null, 2),
                },
            ],
        };
    } catch (error: any) {
        return {
            content: [
                {
                    type: "text",
                    text: `Error calling Trello API: ${error.response?.data || error.message}`,
                },
            ],
            isError: true,
        };
    }
});

async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("Trello MCP Server running on stdio");
}

main().catch((error) => {
    console.error("Server error:", error);
    process.exit(1);
});
