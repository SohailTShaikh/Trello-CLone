
import { trelloApi, authParams } from "../api/trelloApi";

export const getBoards = async () => {
  const response = await trelloApi.get("/members/me/boards", {
    params: authParams,
  });

  return response.data;
};

export const createBoard = async (name) => {
  const response = await trelloApi.post("/boards/", null, {
    params: {
      ...authParams,
      name,
    },
  });

  return response.data;
};