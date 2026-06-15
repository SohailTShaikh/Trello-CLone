
import { trelloApi, authParams } from "../api/trelloApi";

export const getLists = async (boardId) => {
  const response = await trelloApi.get(
    `/boards/${boardId}/lists`,
    {
      params: authParams,
    }
  );

  return response.data;
};

export const createList = async (boardId, name) => {
  const response = await trelloApi.post(
    "/lists",
    null,
    {
      params: {
        ...authParams,
        idBoard: boardId,
        name,
      },
    }
  );

  return response.data;
};

export const deleteList = async (listId) => {
  await trelloApi.put(
    `/lists/${listId}/closed`,
    null,
    {
      params: {
        ...authParams,
        value: true,
      },
    }
  );
};