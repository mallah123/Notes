import { useEffect, useState } from "react";
import API from "../api";

function NoteForm({ fetchNotes }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [error, setError] = useState("");
  const [lastSaved, setLastSaved] = useState(null); // ✅ prevent duplicate autosave

  // ✅ AUTO SAVE (Improved - No duplicate spam)
  useEffect(() => {
    const timer = setTimeout(async () => {
      // Only save if content changed
      if ((title.trim() || content.trim()) && (title !== lastSaved?.title || content !== lastSaved?.content || tags !== lastSaved?.tags)) {
        try {
          await API.post("/notes", { title, content, tags });

          setLastSaved({ title, content, tags }); // track last saved
          fetchNotes();

          console.log("Auto-saved...");
        } catch {
          console.log("Auto save failed");
        }
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [title, content, tags]);

  // ✅ MANUAL SAVE
  const handleSubmit = async () => {
    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    try {
      await API.post("/notes", { title, content, tags });

      // reset fields
      setTitle("");
      setContent("");
      setTags("");
      setError("");
      setLastSaved(null);

      fetchNotes();
    } catch {
      setError("Failed to create note");
    }
  };

  return (
    <div className="card shadow-lg p-4 mb-4 border-0 rounded-4">
      <h5 className="mb-3 text-primary fw-bold">➕ Add New Note</h5>

      {error && <p className="text-danger">{error}</p>}

      {/* TITLE */}
      <input
        className="form-control mb-3"
        placeholder="Enter title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* CONTENT */}
      <textarea
        className="form-control mb-3"
        placeholder="Write your note..."
        rows="3"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      {/* TAGS */}
      <input
        className="form-control mb-3"
        placeholder="Tags (comma separated)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />

      {/* BUTTON */}
      <button className="btn btn-primary w-100 fw-bold" onClick={handleSubmit}>
        💾 Save Note
      </button>
    </div>
  );
}

export default NoteForm;