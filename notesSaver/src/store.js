import { configureStore } from "@reduxjs/toolkit";

export const store = configureStore({
  reducer: {
    paste: pasteReducer ,
  },
});