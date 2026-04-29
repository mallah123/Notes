import React, { useEffect, useState, useCallback } from "react";
import API from "./api";
import NoteList from "./components/NoteList";
import NoteForm from "./components/NoteForm";
import SearchBar from "./components/SearchBar";

function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ✅ Fetch Notes (optimized)
  const fetchNotes = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const res = await API.get(`/notes?search=${search}`);
      setNotes(res.data);
    } catch (err) {
      console.error(err);
      setError("❌ Failed to load notes");
    }

    setLoading(false);
  }, [search]);

  // ✅ Debounce Search (optimized)
  useEffect(() => {
    const delay = setTimeout(() => {
      fetchNotes();
    }, 300);

    return () => clearTimeout(delay);
  }, [search, fetchNotes]);

  // ✅ Initial Load
  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  return (
    <div className="container py-4">

      {/* HEADER */}
      <h2 className="text-center mb-4 fw-bold text-primary">
        📝 Notes App
      </h2>

      {/* SEARCH */}
      <SearchBar setSearch={setSearch} />

      {/* FORM */}
      <div className="row justify-content-center">
        <div className="col-md-8">
          <NoteForm fetchNotes={fetchNotes} />
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <p className="text-center text-danger mt-3">{error}</p>
      )}

      {/* LOADING */}
      {loading ? (
        <p className="text-center mt-4">⏳ Loading notes...</p>
      ) : notes.length === 0 ? (
        <p className="text-center mt-4 text-muted">
          📭 No notes found
        </p>
      ) : (
        <NoteList notes={notes} fetchNotes={fetchNotes} />
      )}

    </div>
  );
}

export default App;