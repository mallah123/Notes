const express = require("express");
const app = express();

app.use(express.json());

const users = [
  { id: 1, name: "Amit", email: "amit@test.com" },
  { id: 2, name: "Riya", email: "riya@test.com" }
];

let notes = [
  { id: 1, title: "Note 1", content: "Content 1", userId: 1 },
  { id: 2, title: "Note 2", content: "Content 2", userId: 2 }
];


// ================= USERS =================

// GET ALL USERS
app.get("/users", (req, res) => {
  res.send(users);
});


// GET USER BY ID
app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) return res.status(404).send("User not found");

  res.send(user);
});


// ================= NOTES =================

// COUNT NOTES
app.get("/notes/count", (req, res) => {
  const total = notes.length;
  res.send({ total });
});


// MOCK EXTERNAL API
async function fetchExternalData() {
  return { message: "External API working" };
}

app.get("/external-data", async (req, res) => {
  const data = await fetchExternalData();
  res.send(data);
});


// GET ALL NOTES
app.get("/notes", (req, res) => {
  if (notes.length === 0) {
    return res.send({ message: "No notes found" });
  }

  res.send(notes);
});


// GENERATE ID
function generateNoteId() {
  return Date.now(); // safe unique id
}


// CREATE NOTE
app.post("/notes", (req, res) => {
  const { title, content, userId } = req.body;

  if (!title) {
    return res.status(400).send("Title is required");
  }

  const newNote = {
    id: generateNoteId(),
    title,
    content,
    userId
  };

  notes.push(newNote);
  res.send(newNote);
});


// DELETE NOTE
app.delete("/notes/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = notes.findIndex(n => n.id === id);

  if (index === -1) {
    return res.status(404).send("Note not found");
  }

  notes.splice(index, 1);
  res.send({ message: "Note deleted" });
});


// UPDATE USER
app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name } = req.body;

  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).send("User not found");
  }

  user.name = name;

  res.send(user);
});


// GET USER NOTES
app.get("/user-notes/:userId", (req, res) => {
  const userId = Number(req.params.userId);

  const userNotes = notes.filter(n => n.userId === userId);

  res.send(userNotes);
});


// LOGIN
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@test.com" && password === "123456") {
    return res.send({ message: "Login successful" });
  }

  res.status(401).send({ message: "Invalid credentials" });
});


// PROFILE
app.get("/profile/:id", (req, res) => {
  const id = Number(req.params.id);

  const user = users.find(u => u.id === id);

  if (!user) return res.status(404).send("User not found");

  res.send(user);
});


// SUM
app.post("/sum", (req, res) => {
  const { a, b } = req.body;

  const total = Number(a) + Number(b);

  res.send({ total });
});


// SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});