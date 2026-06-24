import { createSlice } from '@reduxjs/toolkit'
import { fetchBoards, addBoard } from './boardThunk'

const initialState = {
  boards: [],
  error: null,
}

const boardSlice = createSlice({
  name: 'boards',
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchBoards.pending, (state) => {
        state.error = null
      })

      .addCase(fetchBoards.fulfilled, (state, action) => {
        state.boards = action.payload
      })

      .addCase(fetchBoards.rejected, (state, action) => {
        state.error = action.payload
      })

      .addCase(addBoard.pending, (state) => {
        state.error = null
      })

      .addCase(addBoard.fulfilled, (state, action) => {
        state.boards = action.payload
      })

      .addCase(addBoard.rejected, (state, action) => {
        state.error = action.payload
      })
  },
})

export default boardSlice.reducer
