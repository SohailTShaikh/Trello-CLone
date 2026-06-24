import { configureStore } from '@reduxjs/toolkit'
import boardReducer from '../features/boards/boardSlice'
import listReducer from '../features/lists/listSlice'

export const store = configureStore({
  reducer: {
    boards: boardReducer,
    lists: listReducer,
  },
})
