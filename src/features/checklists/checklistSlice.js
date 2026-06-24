import { createSlice } from '@reduxjs/toolkit'
import * as thunks from './checklistThunk'

const initialState = {
  checklists: {},
  loading: false,
  error: null,
}

const checklistSlice = createSlice({
  name: 'checklists',
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    Object.values(thunks).forEach((thunk) => {
      builder.addCase(thunk.fulfilled, (state, action) => {
        state.checklists[action.payload.cardId] = action.payload.checklists
      })
    })
  },
})

export default checklistSlice.reducer
