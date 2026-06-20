
import axios from "axios";
import { config } from "../config/config";

export const trelloApi = axios.create({
    baseURL: config.BASE_URL,
});

export const authParams = {
    key: config.API_KEY,
    token: config.TOKEN,
};