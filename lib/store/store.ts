import { configureStore } from "@reduxjs/toolkit";
import kontakReducer from "./kontakSlice";

export const store = configureStore({
  reducer: {
    kontak: kontakReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
