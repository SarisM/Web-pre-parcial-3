import { configureStore } from '@reduxjs/toolkit'
import authSlice from './authSlice'
import characterSlice from './characterSlice'

export const store = configureStore({
  reducer: {
    characters: characterSlice,
    auth: authSlice
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch