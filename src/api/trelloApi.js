
import axios from "axios";

const API_KEY = "REMOVED_API_KEY";
const TOKEN = "REMOVED_TOKEN";

export const trelloApi = axios.create({
    baseURL: "https://api.trello.com/1",
});

export const authParams = {
    key: API_KEY,
    token: TOKEN,
};