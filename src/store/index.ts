import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "./slices/todoSlice";
import themeReducer  from "./slices/theme";
import langReducer from "./slices/language";

export const store = configureStore({
  reducer: {
    todos: todoReducer,
    theme: themeReducer,
    lang: langReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
