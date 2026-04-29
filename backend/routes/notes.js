const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ CREATE NOTE (tags + pin)
router.post("/", async (req, res) => {
  try {
    const { title, content, tags, is_pinned } = req.body;

    if (!title || title.trim() === "") {
      return res.status(400).json({ error: "Title required" });
    }

    const result = await db.query(
      `INSERT INTO notes (title, content, tags, is_pinned)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [title, content, tags, is_pinned || false]
    );

    res.json(result.rows[0]);
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ GET ALL + SEARCH + PIN FIRST
router.get("/", async (req, res) => {
  try {
    const { search } = req.query;

    let result;

    if (search) {
      result = await db.query(
        `SELECT * FROM notes 
         WHERE title ILIKE $1 OR content ILIKE $1 OR tags ILIKE $1
         ORDER BY is_pinned DESC, updated_at DESC`,
        [`%${search}%`]
      );
    } else {
      result = await db.query(
        `SELECT * FROM notes 
         ORDER BY is_pinned DESC, updated_at DESC`
      );
    }

    res.json(result.rows);

  } catch (err) {
    console.error("❌ ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ TOGGLE PIN
router.put("/pin/:id", async (req, res) => {
  try {
    const result = await db.query(
      `UPDATE notes 
       SET is_pinned = NOT is_pinned, updated_at = NOW()
       WHERE id = $1 RETURNING *`,
      [req.params.id]
    );

    res.json(result.rows[0]);
  } catch {
    res.status(500).json({ error: "Pin failed" });
  }
});

// ✅ UPDATE NOTE
router.put("/:id", async (req, res) => {
  try {
    const { title, content, tags } = req.body;

    if (!title) {
      return res.status(400).json({ error: "Title required" });
    }

    const result = await db.query(
      `UPDATE notes 
       SET title=$1, content=$2, tags=$3, updated_at=NOW()
       WHERE id=$4 RETURNING *`,
      [title, content, tags, req.params.id]
    );

    res.json(result.rows[0]);
  } catch {
    res.status(500).json({ error: "Update failed" });
  }
});

// ✅ DELETE
router.delete("/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM notes WHERE id=$1", [req.params.id]);
    res.json({ message: "Deleted successfully" });
  } catch {
    res.status(500).json({ error: "Delete failed" });
  }
});

module.exports = router;