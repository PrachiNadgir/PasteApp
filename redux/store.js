import { configureStore } from '@reduxjs/toolkit'
import pasteReducer from '../features/pasteSlice.js'
export const store = configureStore({
  reducer: {
    paste: pasteReducer,
  },
})