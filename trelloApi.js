import axios from "axios";
const API_KEY = process.env.TRELLO_API_KEY;
const API_TOKEN = process.env.TRELLO_API_TOKEN;
if (!API_KEY || !API_TOKEN) {
    console.error("TRELLO_API_KEY and TRELLO_API_TOKEN environment variables must be defined");
    process.exit(1);
}
export const trelloApi = axios.create({
    baseURL: "https://api.trello.com/1",
    params: {
        key: API_KEY,
        token: API_TOKEN
    }
});
//# sourceMappingURL=trelloApi.js.map