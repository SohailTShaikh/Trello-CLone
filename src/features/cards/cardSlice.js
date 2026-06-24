import { createSlice } from '@reduxjs/toolkit'
import { fetchCards, addCard, removeCard } from './cardThunk'

const initialState = {
  cards: {},
  loading: false,
  error: null,
}

const cardSlice = createSlice({
  name: 'cards',
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchCards.pending, (state) => {
        state.loading = true
      })

      .addCase(fetchCards.fulfilled, (state, action) => {
        state.loading = false

        state.cards[action.payload.listId] = action.payload.cards
      })

      .addCase(fetchCards.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      .addCase(addCard.fulfilled, (state, action) => {
        state.cards[action.payload.listId] = action.payload.cards
      })

      .addCase(removeCard.fulfilled, (state, action) => {
        state.cards[action.payload.listId] = action.payload.cards
      })
  },
})

export default cardSlice.reducer
