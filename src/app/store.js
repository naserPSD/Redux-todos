import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "../features/TodoSlice.js";

export const store = configureStore({
  reducer: {
    todosR: todosReducer,
  },
});
