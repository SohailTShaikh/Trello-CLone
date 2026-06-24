import { createSlice } from '@reduxjs/toolkit'
import { fetchLists, addList, removeList } from './listThunk'

const initialState = {
  lists: [],
  loading: false,
  error: null,
}

const listSlice = createSlice({
  name: 'lists',
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchLists.pending, (state) => {
        state.loading = true
        state.error = null
      })

      .addCase(fetchLists.fulfilled, (state, action) => {
        state.loading = false
        state.lists = action.payload
      })

      .addCase(fetchLists.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      .addCase(addList.pending, (state) => {
        state.loading = true
      })

      .addCase(addList.fulfilled, (state, action) => {
        state.loading = false
        state.lists = action.payload
      })

      .addCase(addList.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      .addCase(removeList.pending, (state) => {
        state.loading = true
      })

      .addCase(removeList.fulfilled, (state, action) => {
        state.loading = false
        state.lists = action.payload
      })

      .addCase(removeList.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export default listSlice.reducer
