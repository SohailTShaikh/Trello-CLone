import { createAsyncThunk } from '@reduxjs/toolkit'
import { getCards, createCard, deleteCard } from '../../services/cardService'

export const fetchCards = createAsyncThunk(
  'cards/fetchCards',
  async (listId, { rejectWithValue }) => {
    try {
      const data = await getCards(listId)

      return {
        listId,
        cards: data,
      }
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch cards',
      )
    }
  },
)

export const addCard = createAsyncThunk(
  'cards/addCard',
  async ({ listId, name }, { rejectWithValue }) => {
    try {
      await createCard(listId, name)

      const data = await getCards(listId)

      return {
        listId,
        cards: data,
      }
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to create card',
      )
    }
  },
)

export const removeCard = createAsyncThunk(
  'cards/removeCard',
  async ({ listId, cardId }, { rejectWithValue }) => {
    try {
      await deleteCard(cardId)

      const data = await getCards(listId)

      return {
        listId,
        cards: data,
      }
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to delete card',
      )
    }
  },
)
