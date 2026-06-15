
import { trelloApi, authParams } from "../api/trelloApi";

export const getCards = async (listId) => {
  const response = await trelloApi.get(
    `/lists/${listId}/cards`,
    {
      params: authParams,
    }
  );

  return response.data;
};

export const createCard = async (listId, name) => {
  const response = await trelloApi.post(
    "/cards",
    null,
    {
      params: {
        ...authParams,
        idList: listId,
        name,
      },
    }
  );

  return response.data;
};

export const deleteCard = async (cardId) => {
  await trelloApi.delete(
    `/cards/${cardId}`,
    {
      params: authParams,
    }
  );
};