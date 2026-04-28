import { useState } from "react";
import API from "../api";

function NoteForm({ fetchNotes }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    try {
      await API.post("/notes", { title, content });
      setTitle("");
      setContent("");
      setError("");
      fetchNotes();
    } catch {
      setError("Failed to create note");
    }
  };

  return (
    <div className="card p-3 mb-3">
      {error && <p className="text-danger">{error}</p>}

      <input
        className="form-control mb-2"
        placeholder="Enter title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="form-control mb-2"
        placeholder="Enter content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button className="btn btn-primary" onClick={handleSubmit}>
        Add Note
      </button>
    </div>
  );
}

export default NoteForm;