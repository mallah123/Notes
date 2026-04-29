const express = require("express");
const app = express();

app.use(express.json());

// ✅ DATA
const users = [
  { id: 1, name: "Amit", email: "amit@test.com" },
  { id: 2, name: "Riya", email: "riya@test.com" }
];

let notes = [
  { id: 1, title: "Note 1", content: "Content 1", userId: 1 },
  { id: 2, title: "Note 2", content: "Content 2", userId: 2 }
];

// ✅ GET ALL USERS
app.get("/users", (req, res) => {
  res.json(users); // ❌ userList -> fixed
});

// ✅ GET USER BY ID
app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id); // ❗ convert to number
  const user = users.find(u => u.id === id);

  if (!user) return res.status(404).json({ message: "User not found" });

  res.json(user);
});

// ✅ NOTES COUNT
app.get("/notes/count", (req, res) => {
  const total = notes.length; // ❌ lenght fixed
  res.json({ total });
});

// ✅ EXTERNAL DATA MOCK
async function fetchExternalData() {
  return { message: "External API working" };
}

app.get("/external-data", async (req, res) => {
  const data = await fetchExternalData(); // ❗ await added
  res.json(data);
});

// ✅ GET ALL NOTES
app.get("/notes", (req, res) => {
  if (notes.length === 0) { // ❌ = [] fixed
    return res.json({ message: "No notes found" });
  }

  res.json(notes);
});

// ✅ GENERATE UNIQUE ID
function generateNoteId() {
  return Math.floor(Math.random() * 100000);
}

// ✅ CREATE NOTE
app.post("/notes", (req, res) => {
  const { title, content, userId } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const newNote = {
    id: generateNoteId(), // ❌ newId bug fixed
    title,
    content,
    userId
  };

  notes.push(newNote);
  res.status(201).json(newNote);
});

// ✅ DELETE NOTE
app.delete("/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const noteIndex = notes.findIndex(n => n.id === id);

  if (noteIndex === -1) {
    return res.status(404).json({ message: "Note not found" });
  }

  notes.splice(noteIndex, 1);
  res.json({ message: "Note deleted" });
});

// ✅ UPDATE USER
app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name } = req.body;

  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.name = name; // ❌ username bug fixed
  res.json(user);
});

// ✅ GET USER NOTES
app.get("/user-notes/:userId", (req, res) => {
  const userId = Number(req.params.userId);

  const userNotes = notes.filter(n => n.userId === userId); // ❌ = fixed
  res.json(userNotes);
});

// ✅ LOGIN
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@test.com" && password === "123456") { // ❌ OR fixed
    return res.json({ message: "Login successful" });
  }

  res.status(401).json({ message: "Invalid credentials" });
});

// ✅ PROFILE
app.get("/profile/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id); // ❌ filter fixed

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});

// ✅ SUM API
app.post("/sum", (req, res) => {
  const { a, b } = req.body;

  const total = Number(a) + Number(b); // ❗ type safe
  res.json({ total });
});

// ✅ SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});