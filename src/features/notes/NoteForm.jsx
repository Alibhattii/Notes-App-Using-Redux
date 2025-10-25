import { useState } from "react";
import { useDispatch } from "react-redux";
import { addNote } from "./notesSlice";
import "./Notes.css";
import { color } from "framer-motion";

export default function NoteForm() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tag, setTag] = useState("General");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) return;
    dispatch(addNote({ title, content, tag }));
    setTitle("");
    setContent("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Add Note</h2>
      <input
        type="text"
        value={title}
        placeholder="Title"
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        value={content}
        placeholder="Write your note..."
        onChange={(e) => setContent(e.target.value)}
      />
      <select value={tag} onChange={(e) => setTag(e.target.value)}>
        <option>General</option>
        <option>Work</option>
        <option>Personal</option>
        <option>Study</option>
      </select>
      <button type="submit">Add</button>
    </form>
  );
}
