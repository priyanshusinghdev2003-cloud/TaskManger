import express from "express";
import {
  createTask,
  deleteTask,
  getParticularTask,
  getTask,
  updateTask,
} from "../controller/task.controller.js";
import userAuth from "../middleware/auth.middelware.js";

const router = express.Router();

router.route("/").post(userAuth, createTask).get(userAuth, getTask);
router.route("/updateTask/:id").put(userAuth, updateTask);
router.route("/deleteTask/:id").delete(userAuth, deleteTask);
router.route("task/:id").get(userAuth, getParticularTask);

export default router;
