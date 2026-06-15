
import axios from "axios";

const API_KEY = import.meta.env.VITE_TRELLO_API_KEY;
const TOKEN = import.meta.env.VITE_TRELLO_TOKEN;

const BASE_URL = "https://api.trello.com/1";

export const getChecklists = async (cardId) => {
    const response = await axios.get(
        `${BASE_URL}/cards/${cardId}/checklists`,
        {
            params: {
                key: API_KEY,
                token: TOKEN,
            },
        }
    );

    return response.data;
};

export const createChecklist = async (
    cardId,
    checklistName
) => {
    const response = await axios.post(
        `${BASE_URL}/checklists`,
        {},
        {
            params: {
                idCard: cardId,
                name: checklistName,
                key: API_KEY,
                token: TOKEN,
            },
        }
    );

    return response.data;
};

export const deleteChecklist = async (
    checklistId
) => {
    await axios.delete(
        `${BASE_URL}/checklists/${checklistId}`,
        {
            params: {
                key: API_KEY,
                token: TOKEN,
            },
        }
    );
};