import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './slices/cartSlice';
import { booksApi } from './api/booksApi';

/**
 * The central Redux store configuration for the application.
 * Integrates RTK Query reducers and middleware alongside standard slices.
 */
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    [booksApi.reducerPath]: booksApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(booksApi.middleware),
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
