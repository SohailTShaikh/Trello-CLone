import { trelloApi } from '../api/trelloApi'

export const getLists = async (boardId) => {
  const response = await trelloApi.get(`/boards/${boardId}/lists`)
  return response.data
}

export const createList = async (boardId, name) => {
  const response = await trelloApi.post('/lists', null, {
    params: {
      idBoard: boardId,
      name,
    },
  })

  return response.data
}

export const deleteList = async (listId) => {
  await trelloApi.put(`/lists/${listId}/closed`, null, {
    params: {
      value: true,
    },
  })
}
