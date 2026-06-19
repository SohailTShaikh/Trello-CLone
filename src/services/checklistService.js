import { trelloApi, authParams } from "../api/trelloApi";

export const getChecklists = async (cardId) => {
    const response = await trelloApi.get(
        `/cards/${cardId}/checklists`,
        {
            params: authParams,
        }
    );

    return response.data;
};

export const createChecklist = async (cardId, checklistName) => {
    const response = await trelloApi.post(
        `/checklists`,
        {},
        {
            params: {
                ...authParams,
                idCard: cardId,
                name: checklistName,
            },
        }
    );

    return response.data;
};

export const deleteChecklist = async (checklistId) => {
    await trelloApi.delete(
        `/checklists/${checklistId}`,
        {
            params: authParams,
        }
    );
};