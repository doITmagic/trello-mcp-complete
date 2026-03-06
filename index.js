#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, } from "@modelcontextprotocol/sdk/types.js";
import axios from "axios";
const API_KEY = process.env.TRELLO_API_KEY;
const API_TOKEN = process.env.TRELLO_API_TOKEN;
if (!API_KEY || !API_TOKEN) {
    console.error("TRELLO_API_KEY and TRELLO_API_TOKEN environment variables must be defined");
    process.exit(1);
}
const trelloApi = axios.create({
    baseURL: "https://api.trello.com/1",
    params: {
        key: API_KEY,
        token: API_TOKEN
    }
});
const server = new Server({
    name: "trello_mcp_server",
    version: "1.1.0",
}, {
    capabilities: {
        tools: {},
    },
});
// Define tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            // Core Board
            { name: "create_board", description: "Create a new Trello board", inputSchema: { type: "object", properties: { name: { type: "string" }, desc: { type: "string" } }, required: ["name"] } },
            { name: "get_boards", description: "Get all boards for the authenticated member", inputSchema: { type: "object", properties: {} } },
            { name: "get_board", description: "Get board details by ID", inputSchema: { type: "object", properties: { board_id: { type: "string" } }, required: ["board_id"] } },
            { name: "get_board_field", description: "Get a specific field on a board", inputSchema: { type: "object", properties: { board_id: { type: "string" }, field: { type: "string" } }, required: ["board_id", "field"] } },
            { name: "update_board", description: "Update a board's properties (name, desc, closed)", inputSchema: { type: "object", properties: { board_id: { type: "string" }, name: { type: "string" }, desc: { type: "string" }, closed: { type: "boolean" } }, required: ["board_id"] } },
            { name: "delete_board", description: "Delete a board", inputSchema: { type: "object", properties: { board_id: { type: "string" } }, required: ["board_id"] } },
            // Board - Details & Relationships
            { name: "get_board_actions", description: "Get actions for a board", inputSchema: { type: "object", properties: { board_id: { type: "string" }, filter: { type: "string" } }, required: ["board_id"] } },
            { name: "get_board_stars", description: "Get board stars", inputSchema: { type: "object", properties: { board_id: { type: "string" } }, required: ["board_id"] } },
            { name: "get_board_checklists", description: "Get checklists on a board", inputSchema: { type: "object", properties: { board_id: { type: "string" } }, required: ["board_id"] } },
            { name: "get_board_custom_fields", description: "Get custom fields for a board", inputSchema: { type: "object", properties: { board_id: { type: "string" } }, required: ["board_id"] } },
            { name: "get_board_plugin_data", description: "Get plugin data for a board", inputSchema: { type: "object", properties: { board_id: { type: "string" } }, required: ["board_id"] } },
            { name: "get_board_plugins", description: "Get plugins (Power-Ups) on a board", inputSchema: { type: "object", properties: { board_id: { type: "string" } }, required: ["board_id"] } },
            { name: "create_board_calendar", description: "Create a calendar key for a board", inputSchema: { type: "object", properties: { board_id: { type: "string" } }, required: ["board_id"] } },
            { name: "generate_board_email_key", description: "Generate a new email key for a board", inputSchema: { type: "object", properties: { board_id: { type: "string" } }, required: ["board_id"] } },
            { name: "add_board_tag", description: "Add a tag to a board", inputSchema: { type: "object", properties: { board_id: { type: "string" }, value: { type: "string" } }, required: ["board_id", "value"] } },
            { name: "disable_board_powerup", description: "Disable a Power-Up on a board", inputSchema: { type: "object", properties: { board_id: { type: "string" }, powerUp: { type: "string" } }, required: ["board_id", "powerUp"] } },
            // Board - Memberships & Invites
            { name: "get_board_members", description: "Get members of a board", inputSchema: { type: "object", properties: { board_id: { type: "string" } }, required: ["board_id"] } },
            { name: "get_board_memberships", description: "Get memberships of a board", inputSchema: { type: "object", properties: { board_id: { type: "string" } }, required: ["board_id"] } },
            { name: "invite_member", description: "Invite a member to a board via email", inputSchema: { type: "object", properties: { board_id: { type: "string" }, email: { type: "string" }, fullName: { type: "string" }, type: { type: "string", enum: ["admin", "normal", "observer"] } }, required: ["board_id", "email"] } },
            { name: "update_board_member", description: "Update a member's privilege on a board", inputSchema: { type: "object", properties: { board_id: { type: "string" }, member_id: { type: "string" }, type: { type: "string", enum: ["admin", "normal", "observer"] } }, required: ["board_id", "member_id", "type"] } },
            { name: "update_board_membership", description: "Update a membership on a board", inputSchema: { type: "object", properties: { board_id: { type: "string" }, membership_id: { type: "string" }, type: { type: "string", enum: ["admin", "normal", "observer"] } }, required: ["board_id", "membership_id", "type"] } },
            { name: "remove_board_member", description: "Remove a member from a board", inputSchema: { type: "object", properties: { board_id: { type: "string" }, member_id: { type: "string" } }, required: ["board_id", "member_id"] } },
            // Labels
            { name: "create_label", description: "Create a label", inputSchema: { type: "object", properties: { board_id: { type: "string" }, name: { type: "string" }, color: { type: "string" } }, required: ["board_id", "name", "color"] } },
            { name: "delete_label", description: "Delete a label", inputSchema: { type: "object", properties: { label_id: { type: "string" } }, required: ["label_id"] } },
            { name: "get_board_labels", description: "Get all labels on a board", inputSchema: { type: "object", properties: { board_id: { type: "string" } }, required: ["board_id"] } },
            { name: "get_label", description: "Get a label by ID", inputSchema: { type: "object", properties: { label_id: { type: "string" } }, required: ["label_id"] } },
            { name: "update_label", description: "Update a label", inputSchema: { type: "object", properties: { label_id: { type: "string" }, name: { type: "string" }, color: { type: "string" } }, required: ["label_id"] } },
            { name: "update_label_color", description: "Update a label's color", inputSchema: { type: "object", properties: { label_id: { type: "string" }, color: { type: "string" } }, required: ["label_id", "color"] } },
            { name: "update_label_name", description: "Update a label's name", inputSchema: { type: "object", properties: { label_id: { type: "string" }, name: { type: "string" } }, required: ["label_id", "name"] } },
            // Lists
            { name: "archive_all_cards", description: "Archive all cards in a list", inputSchema: { type: "object", properties: { list_id: { type: "string" } }, required: ["list_id"] } },
            { name: "create_list", description: "Create a list on a board", inputSchema: { type: "object", properties: { board_id: { type: "string" }, name: { type: "string" }, pos: { type: "string", description: "'top', 'bottom', or a positive floating point number" } }, required: ["board_id", "name"] } },
            { name: "get_list", description: "Get a list by ID", inputSchema: { type: "object", properties: { list_id: { type: "string" } }, required: ["list_id"] } },
            { name: "get_list_actions", description: "Get the actions for a list", inputSchema: { type: "object", properties: { list_id: { type: "string" }, filter: { type: "string" } }, required: ["list_id"] } },
            { name: "get_list_board", description: "Get the board a list is on", inputSchema: { type: "object", properties: { list_id: { type: "string" } }, required: ["list_id"] } },
            { name: "get_list_cards", description: "Get cards in a specific list", inputSchema: { type: "object", properties: { list_id: { type: "string" } }, required: ["list_id"] } },
            { name: "get_lists", description: "Get lists on a board", inputSchema: { type: "object", properties: { board_id: { type: "string" }, filter: { type: "string", description: "'all', 'closed', 'none', 'open'" } }, required: ["board_id"] } },
            { name: "move_all_cards_in_list", description: "Move all cards in a list", inputSchema: { type: "object", properties: { list_id: { type: "string" }, idBoard: { type: "string" }, idList: { type: "string" } }, required: ["list_id", "idBoard", "idList"] } },
            { name: "update_list", description: "Update a list (rename, move, archive)", inputSchema: { type: "object", properties: { list_id: { type: "string" }, name: { type: "string" }, closed: { type: "boolean" }, idBoard: { type: "string" }, pos: { type: "string" } }, required: ["list_id"] } },
            { name: "update_list_board", description: "Update a list's board", inputSchema: { type: "object", properties: { list_id: { type: "string" }, idBoard: { type: "string" } }, required: ["list_id", "idBoard"] } },
            { name: "update_list_closed", description: "Archive or unarchive a list", inputSchema: { type: "object", properties: { list_id: { type: "string" }, closed: { type: "boolean" } }, required: ["list_id", "closed"] } },
            { name: "update_list_name", description: "Update a list's name", inputSchema: { type: "object", properties: { list_id: { type: "string" }, name: { type: "string" } }, required: ["list_id", "name"] } },
            { name: "update_list_pos", description: "Update a list's position", inputSchema: { type: "object", properties: { list_id: { type: "string" }, pos: { type: "string" } }, required: ["list_id", "pos"] } },
            { name: "update_list_subscribed", description: "Update a list's subscription state", inputSchema: { type: "object", properties: { list_id: { type: "string" }, subscribed: { type: "boolean" } }, required: ["list_id", "subscribed"] } },
            // Cards
            { name: "create_card", description: "Create a new card", inputSchema: { type: "object", properties: { list_id: { type: "string" }, name: { type: "string" }, desc: { type: "string" }, pos: { type: "string" }, due: { type: "string" }, idLabels: { type: "string", description: "Comma-separated list of label IDs" }, idMembers: { type: "string", description: "Comma-separated list of member IDs" } }, required: ["list_id", "name"] } },
            { name: "delete_card", description: "Delete a card", inputSchema: { type: "object", properties: { card_id: { type: "string" } }, required: ["card_id"] } },
            { name: "get_card", description: "Get a card by ID", inputSchema: { type: "object", properties: { card_id: { type: "string" } }, required: ["card_id"] } },
            { name: "get_card_board", description: "Get the board of a card", inputSchema: { type: "object", properties: { card_id: { type: "string" } }, required: ["card_id"] } },
            { name: "get_card_checkitem_states", description: "Get checkItem states on a card", inputSchema: { type: "object", properties: { card_id: { type: "string" } }, required: ["card_id"] } },
            { name: "get_card_checklists", description: "Get checklists on a card", inputSchema: { type: "object", properties: { card_id: { type: "string" } }, required: ["card_id"] } },
            { name: "get_card_custom_field_items", description: "Get custom field items for a card", inputSchema: { type: "object", properties: { card_id: { type: "string" } }, required: ["card_id"] } },
            { name: "get_card_field", description: "Get a specific field on a card", inputSchema: { type: "object", properties: { card_id: { type: "string" }, field: { type: "string" } }, required: ["card_id", "field"] } },
            { name: "get_card_list", description: "Get the list of a card", inputSchema: { type: "object", properties: { card_id: { type: "string" } }, required: ["card_id"] } },
            { name: "get_card_members", description: "Get members on a card", inputSchema: { type: "object", properties: { card_id: { type: "string" } }, required: ["card_id"] } },
            { name: "get_card_plugin_data", description: "Get plugin data for a card", inputSchema: { type: "object", properties: { card_id: { type: "string" } }, required: ["card_id"] } },
            { name: "get_card_stickers", description: "Get stickers on a card", inputSchema: { type: "object", properties: { card_id: { type: "string" } }, required: ["card_id"] } },
            { name: "get_cards", description: "Get cards on a board", inputSchema: { type: "object", properties: { board_id: { type: "string" }, filter: { type: "string", description: "'all', 'closed', 'none', 'open', 'visible'" } }, required: ["board_id"] } },
            { name: "mark_card_notifications_read", description: "Mark notifications read for a card", inputSchema: { type: "object", properties: { card_id: { type: "string" } }, required: ["card_id"] } },
            { name: "update_card", description: "Update a card (move, rename, edit description, due date, archive)", inputSchema: { type: "object", properties: { card_id: { type: "string" }, name: { type: "string" }, desc: { type: "string" }, idList: { type: "string" }, idBoard: { type: "string" }, closed: { type: "boolean" }, due: { type: "string" }, dueComplete: { type: "boolean" }, pos: { type: "string" } }, required: ["card_id"] } },
            { name: "update_card_custom_field", description: "Update a custom field item on a card", inputSchema: { type: "object", properties: { card_id: { type: "string" }, custom_field_id: { type: "string" }, value: { type: "object", description: "JSON object representing the value, e.g. {text: 'hello'} or {number: 42}" } }, required: ["card_id", "custom_field_id", "value"] } },
            // Card Attachments, Labels, Members & Stickers
            { name: "add_attachment_to_card", description: "Add an attachment to a card via URL", inputSchema: { type: "object", properties: { card_id: { type: "string" }, url: { type: "string" }, name: { type: "string" } }, required: ["card_id", "url"] } },
            { name: "add_label_to_card", description: "Add a label to a card", inputSchema: { type: "object", properties: { card_id: { type: "string" }, label_id: { type: "string" } }, required: ["card_id", "label_id"] } },
            { name: "add_member_to_card", description: "Add a member to a card", inputSchema: { type: "object", properties: { card_id: { type: "string" }, member_id: { type: "string" } }, required: ["card_id", "member_id"] } },
            { name: "add_sticker_to_card", description: "Add a sticker to a card", inputSchema: { type: "object", properties: { card_id: { type: "string" }, image: { type: "string" }, top: { type: "number" }, left: { type: "number" }, zIndex: { type: "number" } }, required: ["card_id", "image", "top", "left", "zIndex"] } },
            { name: "delete_attachment", description: "Delete an attachment from a card", inputSchema: { type: "object", properties: { card_id: { type: "string" }, attachment_id: { type: "string" } }, required: ["card_id", "attachment_id"] } },
            { name: "get_card_attachments", description: "Get all attachments on a card", inputSchema: { type: "object", properties: { card_id: { type: "string" } }, required: ["card_id"] } },
            { name: "get_card_sticker", description: "Get a specific sticker on a card", inputSchema: { type: "object", properties: { card_id: { type: "string" }, sticker_id: { type: "string" } }, required: ["card_id", "sticker_id"] } },
            { name: "remove_label_from_card", description: "Remove a label from a card", inputSchema: { type: "object", properties: { card_id: { type: "string" }, label_id: { type: "string" } }, required: ["card_id", "label_id"] } },
            { name: "remove_member_from_card", description: "Remove a member from a card", inputSchema: { type: "object", properties: { card_id: { type: "string" }, member_id: { type: "string" } }, required: ["card_id", "member_id"] } },
            { name: "remove_sticker_from_card", description: "Remove a sticker from a card", inputSchema: { type: "object", properties: { card_id: { type: "string" }, sticker_id: { type: "string" } }, required: ["card_id", "sticker_id"] } },
            { name: "update_card_sticker", description: "Update a sticker on a card", inputSchema: { type: "object", properties: { card_id: { type: "string" }, sticker_id: { type: "string" }, top: { type: "number" }, left: { type: "number" }, zIndex: { type: "number" } }, required: ["card_id", "sticker_id"] } },
            // Checklists
            { name: "create_checklist", description: "Create a checklist on a card", inputSchema: { type: "object", properties: { card_id: { type: "string" }, name: { type: "string" } }, required: ["card_id", "name"] } },
            { name: "delete_checklist", description: "Delete a checklist", inputSchema: { type: "object", properties: { checklist_id: { type: "string" } }, required: ["checklist_id"] } },
            { name: "get_checklist", description: "Get a checklist", inputSchema: { type: "object", properties: { checklist_id: { type: "string" } }, required: ["checklist_id"] } },
            { name: "get_checklist_board", description: "Get the board the checklist is on", inputSchema: { type: "object", properties: { checklist_id: { type: "string" } }, required: ["checklist_id"] } },
            { name: "get_checklist_cards", description: "Get the cards for a checklist", inputSchema: { type: "object", properties: { checklist_id: { type: "string" } }, required: ["checklist_id"] } },
            { name: "get_checklist_checkitems", description: "Get the check items on a checklist", inputSchema: { type: "object", properties: { checklist_id: { type: "string" } }, required: ["checklist_id"] } },
            { name: "get_checklist_field", description: "Get a specific field on a checklist", inputSchema: { type: "object", properties: { checklist_id: { type: "string" }, field: { type: "string" } }, required: ["checklist_id", "field"] } },
            { name: "update_checklist", description: "Update a checklist name, pos, or idCard", inputSchema: { type: "object", properties: { checklist_id: { type: "string" }, name: { type: "string" }, pos: { type: "string" }, idCard: { type: "string" } }, required: ["checklist_id"] } },
            // Checkitems
            { name: "create_checkitem", description: "Create a checkitem on a checklist", inputSchema: { type: "object", properties: { checklist_id: { type: "string" }, name: { type: "string" }, pos: { type: "string" }, checked: { type: "boolean" } }, required: ["checklist_id", "name"] } },
            { name: "delete_checkitem", description: "Delete a checkitem from a checklist", inputSchema: { type: "object", properties: { checklist_id: { type: "string" }, checkitem_id: { type: "string" } }, required: ["checklist_id", "checkitem_id"] } },
            { name: "get_checkitem", description: "Get a checkitem from a checklist", inputSchema: { type: "object", properties: { checklist_id: { type: "string" }, checkitem_id: { type: "string" } }, required: ["checklist_id", "checkitem_id"] } },
            { name: "update_checkitem", description: "Update a checkitem state, name or pos on a card", inputSchema: { type: "object", properties: { card_id: { type: "string" }, checklist_id: { type: "string" }, checkitem_id: { type: "string" }, name: { type: "string" }, state: { type: "string", enum: ["complete", "incomplete"] }, pos: { type: "string" } }, required: ["card_id", "checklist_id", "checkitem_id"] } },
            // Actions & Comments
            { name: "comment_on_card", description: "Add a new comment to a card", inputSchema: { type: "object", properties: { card_id: { type: "string" }, text: { type: "string" } }, required: ["card_id", "text"] } },
            { name: "delete_action", description: "Delete an action (e.g. delete a comment)", inputSchema: { type: "object", properties: { action_id: { type: "string" } }, required: ["action_id"] } },
            { name: "get_action", description: "Get a specific action (e.g. comment)", inputSchema: { type: "object", properties: { action_id: { type: "string" } }, required: ["action_id"] } },
            { name: "get_action_board", description: "Get the board for an action", inputSchema: { type: "object", properties: { action_id: { type: "string" } }, required: ["action_id"] } },
            { name: "get_action_card", description: "Get the card for an action", inputSchema: { type: "object", properties: { action_id: { type: "string" } }, required: ["action_id"] } },
            { name: "get_action_field", description: "Get a specific field on an action", inputSchema: { type: "object", properties: { action_id: { type: "string" }, field: { type: "string" } }, required: ["action_id", "field"] } },
            { name: "get_action_list", description: "Get the list for an action", inputSchema: { type: "object", properties: { action_id: { type: "string" } }, required: ["action_id"] } },
            { name: "get_action_member", description: "Get the member of an action", inputSchema: { type: "object", properties: { action_id: { type: "string" } }, required: ["action_id"] } },
            { name: "get_action_member_creator", description: "Get the member creator of an action", inputSchema: { type: "object", properties: { action_id: { type: "string" } }, required: ["action_id"] } },
            { name: "get_action_organization", description: "Get the organization of an action", inputSchema: { type: "object", properties: { action_id: { type: "string" } }, required: ["action_id"] } },
            { name: "get_card_actions", description: "Get all actions/comments of a card", inputSchema: { type: "object", properties: { card_id: { type: "string" }, filter: { type: "string", description: "A comma-separated list of action types like commentCard, createCard, updateCard" } }, required: ["card_id"] } },
            { name: "update_action_comment", description: "Update text of a comment action", inputSchema: { type: "object", properties: { action_id: { type: "string" }, text: { type: "string" } }, required: ["action_id", "text"] } },
            // Members
            { name: "get_member", description: "Get a member", inputSchema: { type: "object", properties: { member_id: { type: "string", description: "The ID or username of the member" } }, required: ["member_id"] } },
            { name: "get_member_actions", description: "Get a member's actions", inputSchema: { type: "object", properties: { member_id: { type: "string" }, filter: { type: "string" } }, required: ["member_id"] } },
            { name: "get_member_board_backgrounds", description: "Get a member's board backgrounds", inputSchema: { type: "object", properties: { member_id: { type: "string" } }, required: ["member_id"] } },
            { name: "get_member_board_stars", description: "Get a member's board stars", inputSchema: { type: "object", properties: { member_id: { type: "string" } }, required: ["member_id"] } },
            { name: "get_member_boards", description: "Get a member's boards", inputSchema: { type: "object", properties: { member_id: { type: "string" }, filter: { type: "string", description: "'all', 'closed', 'members', 'open', 'organization', 'public', 'starred'" } }, required: ["member_id"] } },
            { name: "get_member_cards", description: "Get a member's cards", inputSchema: { type: "object", properties: { member_id: { type: "string" }, filter: { type: "string", description: "'all', 'closed', 'none', 'open', 'visible'" } }, required: ["member_id"] } },
            { name: "get_member_custom_board_backgrounds", description: "Get a member's custom board backgrounds", inputSchema: { type: "object", properties: { member_id: { type: "string" } }, required: ["member_id"] } },
            { name: "get_member_custom_emoji", description: "Get a member's custom emoji", inputSchema: { type: "object", properties: { member_id: { type: "string" } }, required: ["member_id"] } },
            { name: "get_member_custom_stickers", description: "Get a member's custom stickers", inputSchema: { type: "object", properties: { member_id: { type: "string" } }, required: ["member_id"] } },
            { name: "get_member_notifications", description: "Get a member's notifications", inputSchema: { type: "object", properties: { member_id: { type: "string" }, filter: { type: "string" } }, required: ["member_id"] } },
            { name: "get_member_organizations", description: "Get a member's organizations (Workspaces)", inputSchema: { type: "object", properties: { member_id: { type: "string" }, filter: { type: "string", description: "'all', 'members', 'none', 'public'" } }, required: ["member_id"] } },
            { name: "get_member_saved_searches", description: "Get a member's saved searches", inputSchema: { type: "object", properties: { member_id: { type: "string" } }, required: ["member_id"] } },
            { name: "get_member_tokens", description: "Get a member's tokens", inputSchema: { type: "object", properties: { member_id: { type: "string" } }, required: ["member_id"] } },
            { name: "update_member", description: "Update a member", inputSchema: { type: "object", properties: { member_id: { type: "string" }, fullName: { type: "string" }, initials: { type: "string" }, username: { type: "string" }, bio: { type: "string" } }, required: ["member_id"] } },
            // Organizations
            { name: "create_organization", description: "Create an organization (Workspace)", inputSchema: { type: "object", properties: { displayName: { type: "string" }, desc: { type: "string" }, name: { type: "string", description: "A string with a length of at least 3. Only lowercase letters, underscores, and numbers are allowed. Must be unique." }, website: { type: "string" } }, required: ["displayName"] } },
            { name: "create_organization_export", description: "Create an export for an organization", inputSchema: { type: "object", properties: { organization_id: { type: "string" }, attachments: { type: "boolean" } }, required: ["organization_id"] } },
            { name: "create_organization_tag", description: "Create a tag in an organization", inputSchema: { type: "object", properties: { organization_id: { type: "string" }, name: { type: "string" }, color: { type: "string" } }, required: ["organization_id", "name"] } },
            { name: "delete_organization", description: "Delete an organization", inputSchema: { type: "object", properties: { organization_id: { type: "string" } }, required: ["organization_id"] } },
            { name: "delete_organization_associated_domain", description: "Delete an organization's associated domain", inputSchema: { type: "object", properties: { organization_id: { type: "string" } }, required: ["organization_id"] } },
            { name: "delete_organization_org_invite_restrict", description: "Delete an organization's orgInviteRestrict", inputSchema: { type: "object", properties: { organization_id: { type: "string" } }, required: ["organization_id"] } },
            { name: "delete_organization_tag", description: "Delete an organization's tag", inputSchema: { type: "object", properties: { organization_id: { type: "string" }, tag_id: { type: "string" } }, required: ["organization_id", "tag_id"] } },
            { name: "get_organization", description: "Get an organization (Workspace)", inputSchema: { type: "object", properties: { organization_id: { type: "string" } }, required: ["organization_id"] } },
            { name: "get_organization_actions", description: "Get an organization's actions", inputSchema: { type: "object", properties: { organization_id: { type: "string" }, filter: { type: "string" } }, required: ["organization_id"] } },
            { name: "get_organization_boards", description: "Get an organization's boards", inputSchema: { type: "object", properties: { organization_id: { type: "string" }, filter: { type: "string" } }, required: ["organization_id"] } },
            { name: "get_organization_exports", description: "Get an organization's exports", inputSchema: { type: "object", properties: { organization_id: { type: "string" } }, required: ["organization_id"] } },
            { name: "get_organization_members", description: "Get an organization's members", inputSchema: { type: "object", properties: { organization_id: { type: "string" } }, required: ["organization_id"] } },
            { name: "get_organization_memberships", description: "Get memberships of an organization", inputSchema: { type: "object", properties: { organization_id: { type: "string" } }, required: ["organization_id"] } },
            { name: "get_organization_new_billable_guests", description: "Get an organization's new billable guests", inputSchema: { type: "object", properties: { organization_id: { type: "string" }, board_id: { type: "string" } }, required: ["organization_id", "board_id"] } },
            { name: "get_organization_plugin_data", description: "Get an organization's plugin data", inputSchema: { type: "object", properties: { organization_id: { type: "string" } }, required: ["organization_id"] } },
            { name: "get_organization_tags", description: "Get an organization's tags", inputSchema: { type: "object", properties: { organization_id: { type: "string" } }, required: ["organization_id"] } },
            { name: "remove_organization_member", description: "Remove a member from an organization", inputSchema: { type: "object", properties: { organization_id: { type: "string" }, member_id: { type: "string" } }, required: ["organization_id", "member_id"] } },
            { name: "remove_organization_member_all", description: "Remove a member from an organization and all its boards", inputSchema: { type: "object", properties: { organization_id: { type: "string" }, member_id: { type: "string" } }, required: ["organization_id", "member_id"] } },
            { name: "update_organization", description: "Update an organization", inputSchema: { type: "object", properties: { organization_id: { type: "string" }, displayName: { type: "string" }, desc: { type: "string" }, name: { type: "string" }, website: { type: "string" } }, required: ["organization_id"] } },
            { name: "update_organization_member", description: "Update a member's privileges in an organization", inputSchema: { type: "object", properties: { organization_id: { type: "string" }, member_id: { type: "string" }, type: { type: "string", enum: ["admin", "normal"] } }, required: ["organization_id", "member_id", "type"] } },
            { name: "update_organization_member_deactivated", description: "Deactivate or reactivate a member in an organization", inputSchema: { type: "object", properties: { organization_id: { type: "string" }, member_id: { type: "string" }, value: { type: "boolean" } }, required: ["organization_id", "member_id", "value"] } },
            // Notifications
            { name: "get_notification", description: "Get a notification by ID", inputSchema: { type: "object", properties: { notification_id: { type: "string" } }, required: ["notification_id"] } },
            { name: "get_notification_board", description: "Get the board a notification is associated with", inputSchema: { type: "object", properties: { notification_id: { type: "string" } }, required: ["notification_id"] } },
            { name: "get_notification_card", description: "Get the card a notification is associated with", inputSchema: { type: "object", properties: { notification_id: { type: "string" } }, required: ["notification_id"] } },
            { name: "get_notification_field", description: "Get a specific field on a notification", inputSchema: { type: "object", properties: { notification_id: { type: "string" }, field: { type: "string" } }, required: ["notification_id", "field"] } },
            { name: "get_notification_list", description: "Get the list a notification is associated with", inputSchema: { type: "object", properties: { notification_id: { type: "string" } }, required: ["notification_id"] } },
            { name: "get_notification_member", description: "Get the member a notification is associated with", inputSchema: { type: "object", properties: { notification_id: { type: "string" } }, required: ["notification_id"] } },
            { name: "get_notification_member_creator", description: "Get the member who created the notification", inputSchema: { type: "object", properties: { notification_id: { type: "string" } }, required: ["notification_id"] } },
            { name: "get_notification_organization", description: "Get the organization a notification is associated with", inputSchema: { type: "object", properties: { notification_id: { type: "string" } }, required: ["notification_id"] } },
            { name: "mark_all_notifications_read", description: "Mark all notifications as read", inputSchema: { type: "object", properties: {} } },
            { name: "update_notification", description: "Update a notification's read status", inputSchema: { type: "object", properties: { notification_id: { type: "string" }, unread: { type: "boolean" } }, required: ["notification_id", "unread"] } },
            { name: "update_notification_unread", description: "Update a notification's unread status", inputSchema: { type: "object", properties: { notification_id: { type: "string" }, value: { type: "boolean" } }, required: ["notification_id", "value"] } },
            // Reactions (Emoji Reactions on Actions/Comments)
            { name: "create_action_reaction", description: "Add a reaction to an action/comment", inputSchema: { type: "object", properties: { action_id: { type: "string" }, shortName: { type: "string", description: "The shortname of the emoji, e.g. thumbsup, heart, smile" } }, required: ["action_id", "shortName"] } },
            { name: "delete_action_reaction", description: "Delete a reaction from an action/comment", inputSchema: { type: "object", properties: { action_id: { type: "string" }, reaction_id: { type: "string" } }, required: ["action_id", "reaction_id"] } },
            { name: "get_action_reaction", description: "Get a specific reaction on an action", inputSchema: { type: "object", properties: { action_id: { type: "string" }, reaction_id: { type: "string" } }, required: ["action_id", "reaction_id"] } },
            { name: "get_action_reactions", description: "Get reactions on an action", inputSchema: { type: "object", properties: { action_id: { type: "string" } }, required: ["action_id"] } },
            { name: "get_action_reactions_summary", description: "List an action's summary of reactions", inputSchema: { type: "object", properties: { action_id: { type: "string" } }, required: ["action_id"] } },
            // Search
            { name: "search", description: "Search Trello for boards, cards, organizations, or members", inputSchema: { type: "object", properties: { query: { type: "string", description: "The search query" }, idBoards: { type: "string", description: "Comma-separated list of board IDs" }, idOrganizations: { type: "string", description: "Comma-separated list of organization IDs" }, idCards: { type: "string", description: "Comma-separated list of card IDs" }, modelTypes: { type: "string", description: "all, boards, cards, members, organizations" }, partial: { type: "boolean", description: "Use partial (prefix) matching" } }, required: ["query"] } },
            { name: "search_members", description: "Search for members", inputSchema: { type: "object", properties: { query: { type: "string", description: "The search query" }, limit: { type: "number", description: "1 to 20" }, idBoard: { type: "string" }, idOrganization: { type: "string" }, onlyOrgMembers: { type: "boolean" } }, required: ["query"] } }
        ]
    };
});
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    try {
        let response;
        switch (name) {
            // BOARDS
            case "create_board":
                response = await trelloApi.post("/boards", { name: args.name, desc: args.desc });
                break;
            case "get_boards":
                response = await trelloApi.get("/members/me/boards");
                break;
            case "get_board":
                response = await trelloApi.get(`/boards/${args.board_id}`);
                break;
            case "get_board_field":
                response = await trelloApi.get(`/boards/${args.board_id}/${args.field}`);
                break;
            case "update_board":
                response = await trelloApi.put(`/boards/${args.board_id}`, { name: args.name, desc: args.desc, closed: args.closed });
                break;
            case "delete_board":
                response = await trelloApi.delete(`/boards/${args.board_id}`);
                break;
            // BOARD DETAILS & RELATIONSHIPS
            case "get_board_actions":
                response = await trelloApi.get(`/boards/${args.board_id}/actions`, { params: { filter: args.filter } });
                break;
            case "get_board_stars":
                response = await trelloApi.get(`/boards/${args.board_id}/boardStars`);
                break;
            case "get_board_checklists":
                response = await trelloApi.get(`/boards/${args.board_id}/checklists`);
                break;
            case "get_board_custom_fields":
                response = await trelloApi.get(`/boards/${args.board_id}/customFields`);
                break;
            case "get_board_plugin_data":
                response = await trelloApi.get(`/boards/${args.board_id}/pluginData`);
                break;
            case "get_board_plugins":
                response = await trelloApi.get(`/boards/${args.board_id}/plugins`);
                break;
            case "create_board_calendar":
                response = await trelloApi.post(`/boards/${args.board_id}/calendars`);
                break;
            case "generate_board_email_key":
                response = await trelloApi.post(`/boards/${args.board_id}/emailKey/generate`);
                break;
            case "add_board_tag":
                response = await trelloApi.post(`/boards/${args.board_id}/idTags`, { value: args.value });
                break;
            case "disable_board_powerup":
                response = await trelloApi.delete(`/boards/${args.board_id}/powerUps/${args.powerUp}`);
                break;
            // BOARD MEMBERS & MEMBERSHIPS
            case "get_board_members":
                response = await trelloApi.get(`/boards/${args.board_id}/members`);
                break;
            case "get_board_memberships":
                response = await trelloApi.get(`/boards/${args.board_id}/memberships`);
                break;
            case "invite_member":
                response = await trelloApi.put(`/boards/${args.board_id}/members`, null, { params: { email: args.email, fullName: args.fullName, type: args.type || "normal" } });
                break;
            case "update_board_member":
                response = await trelloApi.put(`/boards/${args.board_id}/members/${args.member_id}`, { type: args.type });
                break;
            case "update_board_membership":
                response = await trelloApi.put(`/boards/${args.board_id}/memberships/${args.membership_id}`, { type: args.type });
                break;
            case "remove_board_member":
                response = await trelloApi.delete(`/boards/${args.board_id}/members/${args.member_id}`);
                break;
            // LABELS
            case "create_label":
                response = await trelloApi.post("/labels", null, { params: { idBoard: args.board_id, name: args.name, color: args.color } });
                break;
            case "delete_label":
                response = await trelloApi.delete(`/labels/${args.label_id}`);
                break;
            case "get_board_labels":
                response = await trelloApi.get(`/boards/${args.board_id}/labels`);
                break;
            case "get_label":
                response = await trelloApi.get(`/labels/${args.label_id}`);
                break;
            case "update_label":
                response = await trelloApi.put(`/labels/${args.label_id}`, { name: args.name, color: args.color });
                break;
            case "update_label_color":
                response = await trelloApi.put(`/labels/${args.label_id}/color`, null, { params: { value: args.color } });
                break;
            case "update_label_name":
                response = await trelloApi.put(`/labels/${args.label_id}/name`, null, { params: { value: args.name } });
                break;
            // LISTS
            case "archive_all_cards":
                response = await trelloApi.post(`/lists/${args.list_id}/archiveAllCards`);
                break;
            case "create_list":
                response = await trelloApi.post("/lists", { idBoard: args.board_id, name: args.name, pos: args.pos });
                break;
            case "get_list":
                response = await trelloApi.get(`/lists/${args.list_id}`);
                break;
            case "get_list_actions":
                response = await trelloApi.get(`/lists/${args.list_id}/actions`, { params: { filter: args.filter } });
                break;
            case "get_list_board":
                response = await trelloApi.get(`/lists/${args.list_id}/board`);
                break;
            case "get_list_cards":
                response = await trelloApi.get(`/lists/${args.list_id}/cards`);
                break;
            case "get_lists":
                response = await trelloApi.get(`/boards/${args.board_id}/lists`, { params: { filter: args.filter } });
                break;
            case "move_all_cards_in_list":
                response = await trelloApi.post(`/lists/${args.list_id}/moveAllCards`, { idBoard: args.idBoard, idList: args.idList });
                break;
            case "update_list":
                response = await trelloApi.put(`/lists/${args.list_id}`, { name: args.name, closed: args.closed, idBoard: args.idBoard, pos: args.pos });
                break;
            case "update_list_board":
                response = await trelloApi.put(`/lists/${args.list_id}/idBoard`, { value: args.idBoard });
                break;
            case "update_list_closed":
                response = await trelloApi.put(`/lists/${args.list_id}/closed`, { value: args.closed });
                break;
            case "update_list_name":
                response = await trelloApi.put(`/lists/${args.list_id}/name`, { value: args.name });
                break;
            case "update_list_pos":
                response = await trelloApi.put(`/lists/${args.list_id}/pos`, { value: args.pos });
                break;
            case "update_list_subscribed":
                response = await trelloApi.put(`/lists/${args.list_id}/subscribed`, { value: args.subscribed });
                break;
            // CARDS
            case "create_card":
                response = await trelloApi.post("/cards", { idList: args.list_id, name: args.name, desc: args.desc, pos: args.pos, due: args.due, idLabels: args.idLabels, idMembers: args.idMembers });
                break;
            case "delete_card":
                response = await trelloApi.delete(`/cards/${args.card_id}`);
                break;
            case "get_card":
                response = await trelloApi.get(`/cards/${args.card_id}`);
                break;
            case "get_card_board":
                response = await trelloApi.get(`/cards/${args.card_id}/board`);
                break;
            case "get_card_checkitem_states":
                response = await trelloApi.get(`/cards/${args.card_id}/checkItemStates`);
                break;
            case "get_card_checklists":
                response = await trelloApi.get(`/cards/${args.card_id}/checklists`);
                break;
            case "get_card_custom_field_items":
                response = await trelloApi.get(`/cards/${args.card_id}/customFieldItems`);
                break;
            case "get_card_field":
                response = await trelloApi.get(`/cards/${args.card_id}/${args.field}`);
                break;
            case "get_card_list":
                response = await trelloApi.get(`/cards/${args.card_id}/list`);
                break;
            case "get_card_members":
                response = await trelloApi.get(`/cards/${args.card_id}/members`);
                break;
            case "get_card_plugin_data":
                response = await trelloApi.get(`/cards/${args.card_id}/pluginData`);
                break;
            case "get_card_stickers":
                response = await trelloApi.get(`/cards/${args.card_id}/stickers`);
                break;
            case "get_cards":
                response = await trelloApi.get(`/boards/${args.board_id}/cards`, { params: { filter: args.filter } });
                break;
            case "mark_card_notifications_read":
                response = await trelloApi.post(`/cards/${args.card_id}/markAssociatedNotificationsRead`);
                break;
            case "update_card":
                response = await trelloApi.put(`/cards/${args.card_id}`, { name: args.name, desc: args.desc, idList: args.idList, idBoard: args.idBoard, closed: args.closed, due: args.due, dueComplete: args.dueComplete, pos: args.pos });
                break;
            case "update_card_custom_field":
                response = await trelloApi.put(`/cards/${args.card_id}/customField/${args.custom_field_id}/item`, { value: args.value });
                break;
            // CARD ATTACHMENTS, LABELS, MEMBERS & STICKERS
            case "add_attachment_to_card":
                response = await trelloApi.post(`/cards/${args.card_id}/attachments`, { url: args.url, name: args.name });
                break;
            case "add_label_to_card":
                response = await trelloApi.post(`/cards/${args.card_id}/idLabels`, null, { params: { value: args.label_id } });
                break;
            case "add_member_to_card":
                response = await trelloApi.post(`/cards/${args.card_id}/idMembers`, { value: args.member_id });
                break;
            case "add_sticker_to_card":
                response = await trelloApi.post(`/cards/${args.card_id}/stickers`, { image: args.image, top: args.top, left: args.left, zIndex: args.zIndex });
                break;
            case "delete_attachment":
                response = await trelloApi.delete(`/cards/${args.card_id}/attachments/${args.attachment_id}`);
                break;
            case "get_card_attachments":
                response = await trelloApi.get(`/cards/${args.card_id}/attachments`);
                break;
            case "get_card_sticker":
                response = await trelloApi.get(`/cards/${args.card_id}/stickers/${args.sticker_id}`);
                break;
            case "remove_label_from_card":
                response = await trelloApi.delete(`/cards/${args.card_id}/idLabels/${args.label_id}`);
                break;
            case "remove_member_from_card":
                response = await trelloApi.delete(`/cards/${args.card_id}/idMembers/${args.member_id}`);
                break;
            case "remove_sticker_from_card":
                response = await trelloApi.delete(`/cards/${args.card_id}/stickers/${args.sticker_id}`);
                break;
            case "update_card_sticker":
                response = await trelloApi.put(`/cards/${args.card_id}/stickers/${args.sticker_id}`, { top: args.top, left: args.left, zIndex: args.zIndex });
                break;
            // CHECKLISTS
            case "create_checklist":
                response = await trelloApi.post("/checklists", null, { params: { idCard: args.card_id, name: args.name } });
                break;
            case "delete_checklist":
                response = await trelloApi.delete(`/checklists/${args.checklist_id}`);
                break;
            case "get_checklist":
                response = await trelloApi.get(`/checklists/${args.checklist_id}`);
                break;
            case "get_checklist_board":
                response = await trelloApi.get(`/checklists/${args.checklist_id}/board`);
                break;
            case "get_checklist_cards":
                response = await trelloApi.get(`/checklists/${args.checklist_id}/cards`);
                break;
            case "get_checklist_checkitems":
                response = await trelloApi.get(`/checklists/${args.checklist_id}/checkItems`);
                break;
            case "get_checklist_field":
                response = await trelloApi.get(`/checklists/${args.checklist_id}/${args.field}`);
                break;
            case "update_checklist":
                response = await trelloApi.put(`/checklists/${args.checklist_id}`, { name: args.name, pos: args.pos, idCard: args.idCard });
                break;
            // CHECKITEMS
            case "create_checkitem":
                response = await trelloApi.post(`/checklists/${args.checklist_id}/checkItems`, { name: args.name, checked: args.checked, pos: args.pos });
                break;
            case "delete_checkitem":
                response = await trelloApi.delete(`/checklists/${args.checklist_id}/checkItems/${args.checkitem_id}`);
                break;
            case "get_checkitem":
                response = await trelloApi.get(`/checklists/${args.checklist_id}/checkItems/${args.checkitem_id}`);
                break;
            case "update_checkitem":
                response = await trelloApi.put(`/cards/${args.card_id}/checklist/${args.checklist_id}/checkItem/${args.checkitem_id}`, { state: args.state, name: args.name, pos: args.pos });
                break;
            // ACTIONS & COMMENTS
            case "comment_on_card":
                response = await trelloApi.post(`/cards/${args.card_id}/actions/comments`, null, { params: { text: args.text } });
                break;
            case "delete_action":
                response = await trelloApi.delete(`/actions/${args.action_id}`);
                break;
            case "get_action":
                response = await trelloApi.get(`/actions/${args.action_id}`);
                break;
            case "get_action_board":
                response = await trelloApi.get(`/actions/${args.action_id}/board`);
                break;
            case "get_action_card":
                response = await trelloApi.get(`/actions/${args.action_id}/card`);
                break;
            case "get_action_field":
                response = await trelloApi.get(`/actions/${args.action_id}/${args.field}`);
                break;
            case "get_action_list":
                response = await trelloApi.get(`/actions/${args.action_id}/list`);
                break;
            case "get_action_member":
                response = await trelloApi.get(`/actions/${args.action_id}/member`);
                break;
            case "get_action_member_creator":
                response = await trelloApi.get(`/actions/${args.action_id}/memberCreator`);
                break;
            case "get_action_organization":
                response = await trelloApi.get(`/actions/${args.action_id}/organization`);
                break;
            case "get_card_actions":
                response = await trelloApi.get(`/cards/${args.card_id}/actions`, { params: { filter: args.filter } });
                break;
            case "update_action_comment":
                response = await trelloApi.put(`/actions/${args.action_id}`, { text: args.text });
                break;
            // MEMBERS
            case "get_member":
                response = await trelloApi.get(`/members/${args.member_id}`);
                break;
            case "get_member_actions":
                response = await trelloApi.get(`/members/${args.member_id}/actions`);
                break;
            case "get_member_board_backgrounds":
                response = await trelloApi.get(`/members/${args.member_id}/boardBackgrounds`);
                break;
            case "get_member_board_stars":
                response = await trelloApi.get(`/members/${args.member_id}/boardStars`);
                break;
            case "get_member_boards":
                response = await trelloApi.get(`/members/${args.member_id}/boards`, { params: { filter: args.filter } });
                break;
            case "get_member_cards":
                response = await trelloApi.get(`/members/${args.member_id}/cards`, { params: { filter: args.filter } });
                break;
            case "get_member_custom_board_backgrounds":
                response = await trelloApi.get(`/members/${args.member_id}/customBoardBackgrounds`);
                break;
            case "get_member_custom_emoji":
                response = await trelloApi.get(`/members/${args.member_id}/customEmoji`);
                break;
            case "get_member_custom_stickers":
                response = await trelloApi.get(`/members/${args.member_id}/customStickers`);
                break;
            case "get_member_notifications":
                response = await trelloApi.get(`/members/${args.member_id}/notifications`, { params: { filter: args.filter } });
                break;
            case "get_member_organizations":
                response = await trelloApi.get(`/members/${args.member_id}/organizations`, { params: { filter: args.filter } });
                break;
            case "get_member_saved_searches":
                response = await trelloApi.get(`/members/${args.member_id}/savedSearches`);
                break;
            case "get_member_tokens":
                response = await trelloApi.get(`/members/${args.member_id}/tokens`);
                break;
            case "update_member":
                response = await trelloApi.put(`/members/${args.member_id}`, { fullName: args.fullName, initials: args.initials, username: args.username, bio: args.bio });
                break;
            // ORGANIZATIONS
            case "create_organization":
                response = await trelloApi.post("/organizations", { displayName: args.displayName, desc: args.desc, name: args.name, website: args.website });
                break;
            case "create_organization_export":
                response = await trelloApi.post(`/organizations/${args.organization_id}/exports`, { attachments: args.attachments });
                break;
            case "create_organization_tag":
                response = await trelloApi.post(`/organizations/${args.organization_id}/tags`, { name: args.name, color: args.color });
                break;
            case "delete_organization":
                response = await trelloApi.delete(`/organizations/${args.organization_id}`);
                break;
            case "delete_organization_associated_domain":
                response = await trelloApi.delete(`/organizations/${args.organization_id}/prefs/associatedDomain`);
                break;
            case "delete_organization_org_invite_restrict":
                response = await trelloApi.delete(`/organizations/${args.organization_id}/prefs/orgInviteRestrict`);
                break;
            case "delete_organization_tag":
                response = await trelloApi.delete(`/organizations/${args.organization_id}/tags/${args.tag_id}`);
                break;
            case "get_organization":
                response = await trelloApi.get(`/organizations/${args.organization_id}`);
                break;
            case "get_organization_actions":
                response = await trelloApi.get(`/organizations/${args.organization_id}/actions`);
                break;
            case "get_organization_boards":
                response = await trelloApi.get(`/organizations/${args.organization_id}/boards`);
                break;
            case "get_organization_exports":
                response = await trelloApi.get(`/organizations/${args.organization_id}/exports`);
                break;
            case "get_organization_members":
                response = await trelloApi.get(`/organizations/${args.organization_id}/members`);
                break;
            case "get_organization_memberships":
                response = await trelloApi.get(`/organizations/${args.organization_id}/memberships`);
                break;
            case "get_organization_new_billable_guests":
                response = await trelloApi.get(`/organizations/${args.organization_id}/newBillableGuests/${args.board_id}`);
                break;
            case "get_organization_plugin_data":
                response = await trelloApi.get(`/organizations/${args.organization_id}/pluginData`);
                break;
            case "get_organization_tags":
                response = await trelloApi.get(`/organizations/${args.organization_id}/tags`);
                break;
            case "remove_organization_member":
                response = await trelloApi.delete(`/organizations/${args.organization_id}/members/${args.member_id}`);
                break;
            case "remove_organization_member_all":
                response = await trelloApi.delete(`/organizations/${args.organization_id}/members/${args.member_id}/all`);
                break;
            case "update_organization":
                response = await trelloApi.put(`/organizations/${args.organization_id}`, { displayName: args.displayName, desc: args.desc, name: args.name, website: args.website });
                break;
            case "update_organization_member":
                response = await trelloApi.put(`/organizations/${args.organization_id}/members/${args.member_id}`, { type: args.type });
                break;
            case "update_organization_member_deactivated":
                response = await trelloApi.put(`/organizations/${args.organization_id}/members/${args.member_id}/deactivated`, { value: args.value });
                break;
            // NOTIFICATIONS
            case "get_notification":
                response = await trelloApi.get(`/notifications/${args.notification_id}`);
                break;
            case "get_notification_board":
                response = await trelloApi.get(`/notifications/${args.notification_id}/board`);
                break;
            case "get_notification_card":
                response = await trelloApi.get(`/notifications/${args.notification_id}/card`);
                break;
            case "get_notification_field":
                response = await trelloApi.get(`/notifications/${args.notification_id}/${args.field}`);
                break;
            case "get_notification_list":
                response = await trelloApi.get(`/notifications/${args.notification_id}/list`);
                break;
            case "get_notification_member":
                response = await trelloApi.get(`/notifications/${args.notification_id}/member`);
                break;
            case "get_notification_member_creator":
                response = await trelloApi.get(`/notifications/${args.notification_id}/memberCreator`);
                break;
            case "get_notification_organization":
                response = await trelloApi.get(`/notifications/${args.notification_id}/organization`);
                break;
            case "mark_all_notifications_read":
                response = await trelloApi.post('/notifications/all/read');
                break;
            case "update_notification":
                response = await trelloApi.put(`/notifications/${args.notification_id}`, { unread: args.unread });
                break;
            case "update_notification_unread":
                response = await trelloApi.put(`/notifications/${args.notification_id}/unread`, null, { params: { value: args.value } });
                break;
            // REACTIONS
            case "create_action_reaction":
                response = await trelloApi.post(`/actions/${args.action_id}/reactions`, { shortName: args.shortName });
                break;
            case "delete_action_reaction":
                response = await trelloApi.delete(`/actions/${args.action_id}/reactions/${args.reaction_id}`);
                break;
            case "get_action_reaction":
                response = await trelloApi.get(`/actions/${args.action_id}/reactions/${args.reaction_id}`);
                break;
            case "get_action_reactions":
                response = await trelloApi.get(`/actions/${args.action_id}/reactions`);
                break;
            case "get_action_reactions_summary":
                response = await trelloApi.get(`/actions/${args.action_id}/reactionsSummary`);
                break;
            // SEARCH
            case "search":
                response = await trelloApi.get("/search", { params: { query: args.query, idBoards: args.idBoards, idOrganizations: args.idOrganizations, idCards: args.idCards, modelTypes: args.modelTypes, partial: args.partial } });
                break;
            case "search_members":
                response = await trelloApi.get("/search/members", { params: { query: args.query, limit: args.limit, idBoard: args.idBoard, idOrganization: args.idOrganization, onlyOrgMembers: args.onlyOrgMembers } });
                break;
            default:
                throw new Error(`Unknown tool: ${name}`);
        }
        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(response.data, null, 2),
                },
            ],
        };
    }
    catch (error) {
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
//# sourceMappingURL=index.js.map