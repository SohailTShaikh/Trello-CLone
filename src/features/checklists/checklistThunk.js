import { createAsyncThunk } from '@reduxjs/toolkit'

import {
  getChecklists,
  createChecklist,
  deleteChecklist,
} from '../../services/checklistService'

import {
  createCheckItem,
  deleteCheckItem,
  updateCheckItemState,
} from '../../services/checkItemService'

export const fetchChecklists = createAsyncThunk(
  'checklists/fetchChecklists',
  async (cardId, { rejectWithValue }) => {
    try {
      const data = await getChecklists(cardId)

      return {
        cardId,
        checklists: data,
      }
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch checklists',
      )
    }
  },
)

export const addChecklist = createAsyncThunk(
  'checklists/addChecklist',
  async ({ cardId, name }, { rejectWithValue }) => {
    try {
      await createChecklist(cardId, name)

      const data = await getChecklists(cardId)

      return {
        cardId,
        checklists: data,
      }
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to create checklist',
      )
    }
  },
)

export const removeChecklist = createAsyncThunk(
  'checklists/removeChecklist',
  async ({ cardId, checklistId }, { rejectWithValue }) => {
    try {
      await deleteChecklist(checklistId)

      const data = await getChecklists(cardId)

      return {
        cardId,
        checklists: data,
      }
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to delete checklist',
      )
    }
  },
)

export const addCheckItem = createAsyncThunk(
  'checklists/addCheckItem',
  async ({ cardId, checklistId, itemName }, { rejectWithValue }) => {
    try {
      await createCheckItem(checklistId, itemName)

      const data = await getChecklists(cardId)

      return {
        cardId,
        checklists: data,
      }
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to create item',
      )
    }
  },
)

export const removeCheckItem = createAsyncThunk(
  'checklists/removeCheckItem',
  async ({ cardId, checklistId, checkItemId }, { rejectWithValue }) => {
    try {
      await deleteCheckItem(checklistId, checkItemId)

      const data = await getChecklists(cardId)

      return {
        cardId,
        checklists: data,
      }
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to delete item',
      )
    }
  },
)

export const toggleCheckItem = createAsyncThunk(
  'checklists/toggleCheckItem',
  async ({ cardId, checkItemId, state }, { rejectWithValue }) => {
    try {
      await updateCheckItemState(cardId, checkItemId, state)

      const data = await getChecklists(cardId)

      return {
        cardId,
        checklists: data,
      }
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to update item',
      )
    }
  },
)
