// src/store.ts
import { configureStore } from '@reduxjs/toolkit'
import { flightApi } from './api/flightApi'

export const store = configureStore({
  reducer: {
    [flightApi.reducerPath]: flightApi.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(flightApi.middleware)
})