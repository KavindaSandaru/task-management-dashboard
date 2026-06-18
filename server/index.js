const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

const priorities = ["Low", "Medium", "High"];
const statuses = ["Todo", "In Progress", "Completed"];
const dataDir = path.join(__dirname, "data");
const dataFile = path.join(dataDir, "tasks.json");

const seedTasks = [
  {
    id: 1,
    title: "Learn Express",
    description: "Create APIs",
    priority: "Medium",
    status: "Todo",
    dueDate: "2026-06-20",
    category: "Learning",
    completed: false,
    createdAt: new Date().toISOString(),
  },
];

const hasOwn = (object, key) =>
  Object.prototype.hasOwnProperty.call(object, key);

const cleanText = (value, fallback = "") => {
  if (typeof value !== "string") {
    return fallback;
  }

  return value.trim();
};

const resolveStatus = (input, existing = {}) => {
  if (
    hasOwn(input, "status") &&
    statuses.includes(input.status)
  ) {
    return input.status;
  }

  if (hasOwn(input, "completed")) {
    return input.completed ? "Completed" : "Todo";
  }

  if (statuses.includes(existing.status)) {
    return existing.status;
  }

  return existing.completed ? "Completed" : "Todo";
};

const normalizeTask = (input, existing = {}) => {
  const status = resolveStatus(input, existing);
  const priority = priorities.includes(input.priority)
    ? input.priority
    : priorities.includes(existing.priority)
    ? existing.priority
    : "Medium";

  return {
    id: existing.id ?? input.id ?? Date.now(),
    title: cleanText(input.title, existing.title || "Untitled Task"),
    description: cleanText(input.description, existing.description || ""),
    priority,
    status,
    category: cleanText(input.category, existing.category || "General"),
    dueDate:
      typeof input.dueDate === "string"
        ? input.dueDate
        : existing.dueDate || "",
    completed: status === "Completed",
    createdAt:
      existing.createdAt ||
      input.createdAt ||
      new Date().toISOString(),
  };
};

const loadTasks = () => {
  try {
    if (fs.existsSync(dataFile)) {
      const fileTasks = JSON.parse(
        fs.readFileSync(dataFile, "utf8")
      );

      if (Array.isArray(fileTasks)) {
        return fileTasks.map((task) => normalizeTask(task));
      }
    }
  } catch (error) {
    console.error("Failed to load saved tasks:", error);
  }

  return seedTasks.map((task) => normalizeTask(task));
};

let tasks = loadTasks();

const saveTasks = () => {
  fs.mkdirSync(dataDir, { recursive: true });
  const nextJson = JSON.stringify(tasks, null, 2);

  if (
    fs.existsSync(dataFile) &&
    fs.readFileSync(dataFile, "utf8") === nextJson
  ) {
    return;
  }

  fs.writeFileSync(dataFile, nextJson);
};

saveTasks();

// GET all tasks
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// CREATE task
app.post("/api/tasks", (req, res) => {
  const newTask = normalizeTask({
    id: Date.now(),
    ...req.body,
  });

  tasks.push(newTask);
  saveTasks();

  res.status(201).json(newTask);
});

// UPDATE task
app.put("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const taskIndex = tasks.findIndex((task) => task.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  const updatedTask = normalizeTask(req.body, tasks[taskIndex]);

  tasks[taskIndex] = updatedTask;
  saveTasks();

  res.json(updatedTask);
});

// DELETE task
app.delete("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();

  res.json({
    message: "Task deleted successfully",
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
