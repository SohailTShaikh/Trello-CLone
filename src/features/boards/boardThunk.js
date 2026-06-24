import { createAsyncThunk } from '@reduxjs/toolkit'
import { getBoards, createBoard } from '../../services/boardService'

export const fetchBoards = createAsyncThunk(
  'boards/fetchBoards',
  async (_, { rejectWithValue }) => {
    try {
      const data = await getBoards()
      return data
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch boards',
      )
    }
  },
)

export const addBoard = createAsyncThunk(
  'boards/addBoard',
  async (boardName, { rejectWithValue }) => {
    try {
      await createBoard(boardName)

      const data = await getBoards()

      return data
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to create board',
      )
    }
  },
)
