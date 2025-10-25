import { configureStore } from "@reduxjs/toolkit";
import notesReducer from "../features/notes/notesSlice";
import themeReducer from "../features/theme/themeSlice";

export const store = configureStore({
  reducer: {
    notes: notesReducer,
    theme: themeReducer,
  },
});
