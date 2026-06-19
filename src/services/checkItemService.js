import { trelloApi, authParams } from "../api/trelloApi";

export const createCheckItem = async (checklistId, name) => {
    const response = await trelloApi.post(
        `/checklists/${checklistId}/checkItems`,
        null,
        {
            params: {
                ...authParams,
                name,
            },
        }
    );

    return response.data;
};

export const deleteCheckItem = async (checklistId, checkItemId) => {
    await trelloApi.delete(
        `/checklists/${checklistId}/checkItems/${checkItemId}`,
        {
            params: authParams,
        }
    );
};

export const updateCheckItemState = async (cardId, checkItemId, state) => {
    const response = await trelloApi.put(
        `/cards/${cardId}/checkItem/${checkItemId}`,
        null,
        {
            params: {
                ...authParams,
                state,
            },
        }
    );

    return response.data;
};