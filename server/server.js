const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");

// Environment variables load karein (Explicit path ke saath)
require("dotenv").config({ path: path.join(__dirname, ".env") });

const app = express();

app.use(cors());
app.use(express.json());

// Check karne ke liye ki URI load ho rahi hai ya nahi
console.log("Loaded MONGO_URI:", process.env.MONGO_URI);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully ✅");
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error);
  });

// Note Schema
const noteSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Note Model
const Note = mongoose.model("Note", noteSchema);

// Home route
app.get("/", (req, res) => {
  res.send("Notes App Backend is Running 😊");
});

// Get all notes
app.get("/api/notes", async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching notes",
    });
  }
});

// Add note
app.post("/api/notes", async (req, res) => {
  try {
    const newNote = await Note.create({
      text: req.body.text,
    });
    res.status(201).json(newNote);
  } catch (error) {
    res.status(500).json({
      message: "Error adding note",
    });
  }
});

// Delete note
app.delete("/api/notes/:id", async (req, res) => {
  try {
    await Note.findByIdAndDelete(req.params.id);
    res.json({
      message: "Note deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting note",
    });
  }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});