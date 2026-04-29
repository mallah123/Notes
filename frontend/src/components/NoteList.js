import { useState } from "react";
import API from "../api";

function NoteList({ notes, fetchNotes }) {
  const [editingId, setEditingId] = useState(null);
  const [viewNote, setViewNote] = useState(null); // ✅ VIEW STATE
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // ✅ DELETE
  const deleteNote = async (id) => {
    if (!window.confirm("Delete this note?")) return;
    await API.delete(`/notes/${id}`);
    fetchNotes();
  };

  // ✅ PIN / UNPIN
  const togglePin = async (id) => {
    await API.put(`/notes/pin/${id}`);
    fetchNotes();
  };

  // ✅ EDIT START
  const startEdit = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
  };

  // ✅ UPDATE NOTE
  const updateNote = async (id) => {
    if (!title.trim()) return alert("Title required");

    await API.put(`/notes/${id}`, { title, content });
    setEditingId(null);
    fetchNotes();
  };

  return (
    <>
      <div className="row mt-4">
        {notes.length === 0 ? (
          <p className="text-center">No notes found 📭</p>
        ) : (
          notes.map((note) => (
            <div className="col-md-4" key={note.id}>
              <div className="card shadow border-0 rounded-4 mb-4 h-100">
                <div className="card-body">

                  {/* PIN */}
                  <div className="d-flex justify-content-between mb-2">
                    <span className="badge bg-warning text-dark">
                      {note.is_pinned ? "📌 Pinned" : ""}
                    </span>

                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => togglePin(note.id)}
                    >
                      {note.is_pinned ? "Unpin" : "Pin"}
                    </button>
                  </div>

                  {/* EDIT MODE */}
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
                        className="btn btn-success btn-sm w-100"
                        onClick={() => updateNote(note.id)}
                      >
                        💾 Save
                      </button>
                    </>
                  ) : (
                    <>
                      {/* TITLE */}
                      <h5 className="fw-bold">{note.title}</h5>

                      {/* CONTENT */}
                      <p className="text-muted">
                        {note.content?.slice(0, 80)}...
                      </p>

                      {/* TAGS */}
                      {note.tags && (
                        <div className="mb-2">
                          {note.tags.split(",").map((tag, i) => (
                            <span key={i} className="badge bg-secondary me-1">
                              #{tag.trim()}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* DATES */}
                      <small className="text-muted d-block">
                        Created: {new Date(note.created_at).toLocaleString()}
                      </small>

                      <small className="text-muted d-block mb-2">
                        Updated: {new Date(note.updated_at).toLocaleString()}
                      </small>

                      {/* ACTIONS */}
                      <div className="d-flex gap-2 mt-2">
                        <button
                          className="btn btn-info btn-sm w-100"
                          onClick={() => setViewNote(note)} // ✅ VIEW BUTTON
                        >
                          👁 View
                        </button>

                        <button
                          className="btn btn-warning btn-sm w-100"
                          onClick={() => startEdit(note)}
                        >
                          ✏ Edit
                        </button>

                        <button
                          className="btn btn-danger btn-sm w-100"
                          onClick={() => deleteNote(note.id)}
                        >
                          🗑 Delete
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

      {/* ✅ VIEW MODAL */}
      {viewNote && (
        <div
          className="modal show d-block"
          style={{ background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">{viewNote.title}</h5>
                <button
                  className="btn-close"
                  onClick={() => setViewNote(null)}
                ></button>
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
                <button
                  className="btn btn-secondary"
                  onClick={() => setViewNote(null)}
                >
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