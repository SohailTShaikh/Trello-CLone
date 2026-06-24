import { configureStore } from '@reduxjs/toolkit'
import boardReducer from '../features/boards/boardSlice'
import listReducer from '../features/lists/listSlice'
import cardReducer from '../features/cards/cardSlice'
import checklistReducer from '../features/checklists/checklistSlice'

export const store = configureStore({
  reducer: {
    boards: boardReducer,
    lists: listReducer,
    cards: cardReducer,
    checklists: checklistReducer,
  },
})
