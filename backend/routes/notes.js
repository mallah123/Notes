const express = require("express");
const router = express.Router();
const db = require("../db");

// CREATE NOTE
router.post("/", async (req, res) => {
  const { title, content } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "Title is required" });
  }

  const result = await db.query(
    "INSERT INTO notes (title, content) VALUES ($1, $2) RETURNING *",
    [title, content]
  );

  res.json(result.rows[0]);
});

// GET ALL + SEARCH
router.get("/", async (req, res) => {
  const { search } = req.query;

  let result;

  if (search) {
    result = await db.query(
      `SELECT * FROM notes 
       WHERE title ILIKE $1 OR content ILIKE $1 
       ORDER BY updated_at DESC`,
      [`%${search}%`]
    );
  } else {
    result = await db.query(
      "SELECT * FROM notes ORDER BY updated_at DESC"
    );
  }

  res.json(result.rows);
});

// GET ONE
router.get("/:id", async (req, res) => {
  const result = await db.query(
    "SELECT * FROM notes WHERE id=$1",
    [req.params.id]
  );

  res.json(result.rows[0]);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const { title, content } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Title required" });
  }

  const result = await db.query(
    `UPDATE notes 
     SET title=$1, content=$2, updated_at=NOW() 
     WHERE id=$3 RETURNING *`,
    [title, content, req.params.id]
  );

  res.json(result.rows[0]);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await db.query("DELETE FROM notes WHERE id=$1", [req.params.id]);
  res.json({ message: "Deleted successfully" });
});

module.exports = router;