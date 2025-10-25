import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import NoteForm from "./features/notes/NoteForm";
import NotesList from "./features/notes/NotesList";
import "./App.css";

export default function App() {
  const theme = useSelector((state) => state.theme.mode);

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <h2>Your Notes</h2>
        <NoteForm />
        <NotesList />

        <section id="about" className="about">
          <h2>About NoteFlow</h2>
          <p>
            NoteFlow is a modern note-taking web app built using <b>React</b> and
            <b> Redux Toolkit</b>. It helps you manage your thoughts, organize ideas,
            and keep track of important notes — all stored locally on your device.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
