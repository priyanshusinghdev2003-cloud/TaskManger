import Task from "../models/task.models.js";
import asyncHandler from "../utils/asyncHandler.js";

// Create a new task
export const createTask = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { title, description, priority, deadLine } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  const task = await Task.create({
    userId,
    title,
    description: description || "",
    priority,
    deadLine,
  });

  return res.status(201).json({
    message: "Task created successfully",
    task,
  });
});

// update a task
export const updateTask = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { title, description, priority, status, deadLine } = req.body;

  const task = await Task.findById(id);
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  const updatedTask = await Task.findByIdAndUpdate(
    id,
    {
      title: title || task.title,
      description: description || task.description,
      priority: priority || task.priority,
      status: status || task.status,
      deadLine: deadLine || task.deadLine,
    },
    { new: true }
  );

  return res.status(200).json({
    message: "Task updated successfully",
    task: updatedTask,
  });
});

// read a task
export const getTask = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const tasks = await Task.aggregate([
    { $match: { userId } },
    {
      $addFields: {
        priorityOrder: {
          $switch: {
            branches: [
              { case: { $eq: ["$status", "completed"] }, then: 0 },
              { case: { $eq: ["$priority", "high"] }, then: 3 },
              { case: { $eq: ["$priority", "medium"] }, then: 2 },
              { case: { $eq: ["$priority", "low"] }, then: 1 },
            ],
            default: -1,
          },
        },
      },
    },
    { $sort: { priorityOrder: -1 } },
  ]);

  if (tasks.length === 0) {
    return res
      .status(404)
      .json({ message: "No tasks found, please create one" });
  }

  return res.status(200).json({
    message: "Tasks fetched successfully",
    tasks,
  });
});

// Delete a task
export const deleteTask = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const deletedTask = await Task.findByIdAndDelete(id);

  if (!deletedTask) {
    return res.status(404).json({ error: "Task not found" });
  }

  return res.status(200).json({
    message: "Task deleted successfully",
    task: deletedTask,
  });
});

export const getParticularTask = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const task = await Task.findById(id);
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }
  res.status(200).json({
    message: "Task Found Successfully",
    task,
  });
});
