import { createAsyncThunk } from '@reduxjs/toolkit'
import { getLists, createList, deleteList } from '../../services/listService'

export const fetchLists = createAsyncThunk(
  'lists/fetchLists',
  async (boardId, { rejectWithValue }) => {
    try {
      return await getLists(boardId)
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch lists',
      )
    }
  },
)

export const addList = createAsyncThunk(
  'lists/addList',
  async ({ boardId, name }, { rejectWithValue }) => {
    try {
      await createList(boardId, name)

      return await getLists(boardId)
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to create list',
      )
    }
  },
)

export const removeList = createAsyncThunk(
  'lists/removeList',
  async ({ boardId, listId }, { rejectWithValue }) => {
    try {
      await deleteList(listId)

      return await getLists(boardId)
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to delete list',
      )
    }
  },
)
