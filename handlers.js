import { trelloApi } from "./trelloApi.js";
export async function handleToolCall(name, args) {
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
        // BOARD - DETAILS & RELATIONSHIPS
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
            response = await trelloApi.post(`/boards/${args.board_id}/calendarKey/generate`);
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
        // BOARD - MEMBERSHIPS & INVITES
        case "get_board_members":
            response = await trelloApi.get(`/boards/${args.board_id}/members`);
            break;
        case "get_board_memberships":
            response = await trelloApi.get(`/boards/${args.board_id}/memberships`);
            break;
        case "invite_member":
            response = await trelloApi.put(`/boards/${args.board_id}/members`, { email: args.email, fullName: args.fullName, type: args.type });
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
            response = await trelloApi.post("/labels", { idBoard: args.board_id, name: args.name, color: args.color });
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
    return response.data;
}
//# sourceMappingURL=handlers.js.map