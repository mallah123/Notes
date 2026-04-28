import React, { useEffect, useState } from "react";
import API from "./api";
import NoteList from "./components/NoteList";
import NoteForm from "./components/NoteForm";
import SearchBar from "./components/SearchBar";

function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Fetch Notes API
  const fetchNotes = async () => {
    setLoading(true);
    try {
      const res = await API.get(`/notes?search=${search}`);
      setNotes(res.data);
    } catch (error) {
      alert("Error fetching notes");
    }
    setLoading(false);
  };

  // ✅ Debounce Search (IMPORTANT IMPROVEMENT)
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchNotes();
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [search]);

  // ✅ Initial Load
  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="text-center text-primary">📝 Notes App</h2>

      <SearchBar setSearch={setSearch} />
      <NoteForm fetchNotes={fetchNotes} />

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : (
        <NoteList notes={notes} fetchNotes={fetchNotes} />
      )}
    </div>
  );
}

export default App;