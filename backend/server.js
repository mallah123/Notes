const express = require("express");
const cors = require("cors");
require("dotenv").config();

const notesRoutes = require("./routes/notes");

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ Routes
app.use("/notes", notesRoutes);

// ✅ Health check route
app.get("/", (req, res) => {
  res.send("Notes API running...");
});

// ❌ Don't hardcode port
const PORT = process.env.PORT || 5000;

// ✅ Server start
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});