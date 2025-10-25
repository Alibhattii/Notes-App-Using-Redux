import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../features/theme/themeSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.mode);

  return (
    <nav className="navbar">
      <h1 className="logo">📝 NoteFlow</h1>
      <ul>
        <li><a href="#notes">Notes</a></li>
        <li><a href="#about">About</a></li>
      </ul>
      <button
        className="theme-toggle"
        onClick={() => dispatch(toggleTheme())}
      >
        {theme === "light" ? "🌙 Dark" : "☀️ Light"}
      </button>
    </nav>
  );
}
