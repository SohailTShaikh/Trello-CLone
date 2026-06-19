
import axios from "axios";

const API_KEY = import.meta.env.VITE_TRELLO_API_KEY;
const TOKEN = import.meta.env.VITE_TRELLO_TOKEN;
const BASE_URL = import.meta.env.VITE_TRELLO_BASE_URL;

export const trelloApi = axios.create({
    baseURL: BASE_URL,
});

export const authParams = {
    key: API_KEY,
    token: TOKEN,
};