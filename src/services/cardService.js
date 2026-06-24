import { trelloApi } from '../api/trelloApi'

export const getCards = async (listId) => {
  const response = await trelloApi.get(`/lists/${listId}/cards`)

  return response.data
}

export const createCard = async (listId, name) => {
  const response = await trelloApi.post('/cards', null, {
    params: { idList: listId, name },
  })

  return response.data
}

export const deleteCard = async (cardId) => {
  await trelloApi.delete(`/cards/${cardId}`)
}
