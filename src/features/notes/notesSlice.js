import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

const initialState = {
  notes: [],
  search: "",
  filterTag: "All",
};

const notesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    addNote: (state, action) => {
      const newNote = {
        id: uuidv4(),
        title: action.payload.title,
        content: action.payload.content,
        tag: action.payload.tag || "General",
        date: new Date().toLocaleString(),
      };
      state.notes.push(newNote);
    },
    deleteNote: (state, action) => {
      state.notes = state.notes.filter((n) => n.id !== action.payload);
    },
    editNote: (state, action) => {
      const { id, title, content, tag } = action.payload;
      const note = state.notes.find((n) => n.id === id);
      if (note) {
        note.title = title;
        note.content = content;
        note.tag = tag;
      }
    },
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setFilterTag: (state, action) => {
      state.filterTag = action.payload;
    },
  },
});

export const { addNote, deleteNote, editNote, setSearch, setFilterTag } =
  notesSlice.actions;
export default notesSlice.reducer;
