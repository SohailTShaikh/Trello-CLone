
import axios from "axios";

const API_KEY = import.meta.env.VITE_TRELLO_API_KEY;
const TOKEN = import.meta.env.VITE_TRELLO_TOKEN;

const BASE_URL = "https://api.trello.com/1";

export const createCheckItem = async (
    checklistId,
    name
) => {
    const response = await axios.post(
        `${BASE_URL}/checklists/${checklistId}/checkItems`,
        null,
        {
            params: {
                name,
                key: API_KEY,
                token: TOKEN,
            },
        }
    );

    return response.data;
};

export const deleteCheckItem = async (
    checklistId,
    checkItemId
) => {
    await axios.delete(
        `${BASE_URL}/checklists/${checklistId}/checkItems/${checkItemId}`,
        {
            params: {
                key: API_KEY,
                token: TOKEN,
            },
        }
    );
};

export const updateCheckItemState = async (
    cardId,
    checkItemId,
    state
) => {
    const response = await axios.put(
        `${BASE_URL}/cards/${cardId}/checkItem/${checkItemId}`,
        null,
        {
            params: {
                state,
                key: API_KEY,
                token: TOKEN,
            },
        }
    );

    return response.data;
};