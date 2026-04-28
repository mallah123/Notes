const express = require("express");
const cors = require("cors");

const notesRoutes = require("./routes/notes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/notes", notesRoutes);

app.get("/", (req, res) => {
  res.send("Notes API running...");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});