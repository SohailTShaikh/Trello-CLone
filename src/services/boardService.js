import { trelloApi } from '../api/trelloApi'

export const getBoards = async () => {
  const response = await trelloApi.get('/members/me/boards')
  return response.data
}

export const createBoard = async (name) => {
  const response = await trelloApi.post('/boards/', null, {
    params: { name },
  })

  return response.data
}

export const getBoard = async (boardId) => {
  const response = await trelloApi.get(`/boards/${boardId}`)
  return response.data
}
