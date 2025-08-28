import express from "express";
import {
  createUser,
  getMe,
  loginUser,
  logout,
} from "../controller/user.controller.js";
import userAuth from "../middleware/auth.middelware.js";

const router = express.Router();

router.route("/").post(createUser);
router.route("/login").post(loginUser);
router.route("/me").get(userAuth, getMe);
router.route("/logout").post(userAuth, logout);

export default router;
