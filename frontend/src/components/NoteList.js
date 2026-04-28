import API from "../api";
import { useState } from "react";

function NoteList({ notes, fetchNotes }) {
  const [editingId, setEditingId] = useState(null);
  const [viewNote, setViewNote] = useState(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  const deleteNote = async (id) => {
    if (!window.confirm("Delete this note?")) return;
    try {
      await API.delete(`/notes/${id}`);
      fetchNotes();
    } catch {
      setError("Delete failed");
    }
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
  };

  const updateNote = async (id) => {
    if (!title.trim()) {
      setError("Title required");
      return;
    }

    try {
      await API.put(`/notes/${id}`, { title, content });
      setEditingId(null);
      setError("");
      fetchNotes();
    } catch {
      setError("Update failed");
    }
  };

  return (
    <>
      {error && <p className="text-danger">{error}</p>}

      <div className="row">
        {notes.length === 0 ? (
          <p className="text-center">No notes found 📭</p>
        ) : (
          notes.map((note) => (
            <div className="col-md-4" key={note.id}>
              <div className="card shadow-sm mb-3">
                <div className="card-body">

                  {editingId === note.id ? (
                    <>
                      <input
                        className="form-control mb-2"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                      />
                      <textarea
                        className="form-control mb-2"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                      />
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => updateNote(note.id)}
                      >
                        Save
                      </button>
                    </>
                  ) : (
                    <>
                      <h5>{note.title}</h5>

                      <p>{note.content?.slice(0, 80)}...</p>

                      <small className="text-muted d-block">
                        Created: {new Date(note.created_at).toLocaleString()}
                      </small>

                      <small className="text-muted d-block">
                        Updated: {new Date(note.updated_at).toLocaleString()}
                      </small>

                      <div className="mt-2 d-flex gap-2">
                        <button
                          className="btn btn-info btn-sm"
                          onClick={() => setViewNote(note)}
                        >
                          View
                        </button>

                        <button
                          className="btn btn-warning btn-sm"
                          onClick={() => startEdit(note)}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => deleteNote(note.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </>
                  )}

                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* VIEW MODAL */}
      {viewNote && (
        <div className="modal show d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">{viewNote.title}</h5>
                <button className="btn-close" onClick={() => setViewNote(null)}></button>
              </div>

              <div className="modal-body">
                <p>{viewNote.content}</p>

                <small className="text-muted d-block">
                  Created: {new Date(viewNote.created_at).toLocaleString()}
                </small>

                <small className="text-muted d-block">
                  Updated: {new Date(viewNote.updated_at).toLocaleString()}
                </small>
              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setViewNote(null)}>
                  Close
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default NoteList;