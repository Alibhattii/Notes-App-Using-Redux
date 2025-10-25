import { useSelector, useDispatch } from "react-redux";
import { deleteNote, editNote } from "./notesSlice";
import { useState } from "react";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import "./Notes.css";

export default function NotesList() {
  const { notes, search, filterTag } = useSelector((state) => state.notes);
  const dispatch = useDispatch();

  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ title: "", content: "", tag: "" });
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filteredNotes = notes.filter((note) => {
    const matchesSearch = note.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesTag = filterTag === "All" || note.tag === filterTag;
    return matchesSearch && matchesTag;
  });

  const handleEdit = (note) => {
    setEditingId(note.id);
    setEditData(note);
  };

  const saveEdit = () => {
    dispatch(editNote(editData));
    setEditingId(null);
  };

  const confirmDeleteNote = (id) => {
    setConfirmDelete(id);
  };

  const handleConfirmDelete = () => {
    dispatch(deleteNote(confirmDelete));
    setConfirmDelete(null);
  };

  return (
    <div className="notes-section" id="notes">
      <TransitionGroup className="notes-grid">
        {filteredNotes.map((note) => (
          <CSSTransition key={note.id} timeout={300} classNames="note">
            <div className="note-card">
              {editingId === note.id ? (
                <>
                  <input
                    type="text"
                    value={editData.title}
                    onChange={(e) =>
                      setEditData({ ...editData, title: e.target.value })
                    }
                  />
                  <textarea
                    value={editData.content}
                    onChange={(e) =>
                      setEditData({ ...editData, content: e.target.value })
                    }
                  />
                  <select
                    value={editData.tag}
                    onChange={(e) =>
                      setEditData({ ...editData, tag: e.target.value })
                    }
                  >
                    <option>General</option>
                    <option>Work</option>
                    <option>Personal</option>
                    <option>Study</option>
                  </select>
                  <button onClick={saveEdit}>💾 Save</button>
                </>
              ) : (
                <>
                  <h3>{note.title}</h3>
                  <p>{note.content}</p>
                  <small>#{note.tag}</small>
                  <div className="note-actions">
                    <button onClick={() => handleEdit(note)}>✏️ Edit</button>
                    <button onClick={() => confirmDeleteNote(note.id)}>
                      🗑️ Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          </CSSTransition>
        ))}
        {filteredNotes.length === 0 && (
          <p className="empty">No notes found...</p>
        )}
      </TransitionGroup>

      {confirmDelete && (
        <div className="popup-overlay">
          <div className="popup">
            <h3>Confirm Delete</h3>
            <p>Are you sure you want to delete this note?</p>
            <div className="popup-actions">
              <button onClick={handleConfirmDelete}>Yes, Delete</button>
              <button onClick={() => setConfirmDelete(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
