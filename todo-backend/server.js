const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// CONNECT TO LOCAL MONGODB
// This tells the backend to talk to your MongoDB Compass
mongoose.connect("mongodb://localhost:27017/todo_database")
  .then(() => console.log("Database connected to MongoDB Compass!"))
  .catch(err => console.log("Database connection error: ", err));

// CREATE A DATA SCHEMA (How a task looks)
const Task = mongoose.model("Task", new mongoose.Schema({ text: String }));

// ROUTE 1: Add a new task to the database
app.post("/add", async (req, res) => {
  const newTask = new Task(req.body);
  await newTask.save();
  res.send(newTask);
});

// ROUTE 2: Get all tasks from the database
app.get("/tasks", async (req, res) => {
  const tasks = await Task.find();
  res.send(tasks);
});

// START THE SERVER ON PORT 5000
app.listen(5000, () => console.log("Server running on port 5000"));