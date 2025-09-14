const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/taskdb")
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// ✅ Define Task Schema
const taskSchema = new mongoose.Schema({
  title: String,
  status: { type: String, default: "pending" }
});

const Task = mongoose.model("Task", taskSchema);

// ✅ Routes

// Get all tasks
app.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (err) {
    res.status(500).send(err);
  }
});

// Add a new task
app.post("/tasks", async (req, res) => {
  try {
    const newTask = new Task({ title: req.body.title });
    await newTask.save();
    res.json(newTask);
  } catch (err) {
    res.status(500).send(err);
  }
});

// Update task status (mark as completed)
app.put("/tasks/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(task);
  } catch (err) {
    res.status(500).send(err);
  }
});

// ✅ Start server
app.listen(4000, () => console.log("🚀 Server running on port 4000"));
