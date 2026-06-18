
import axios from "axios";

const API_KEY = import.meta.env.VITE_TRELLO_API_KEY;
const TOKEN = import.meta.env.VITE_TRELLO_TOKEN;

export const trelloApi = axios.create({
    baseURL: "https://api.trello.com/1",
});

export const authParams = {
    key: API_KEY,
    token: TOKEN,
};