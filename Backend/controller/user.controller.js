import User from "../models/user.models.js";
import asyncHandler from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../utils/constant.js";

//generate token
const generateToken = async (id) => {
  try {
    const token = jwt.sign(
      { id },
      JWT_SECRET,
      {},
      {
        expiresIn: "7d",
      }
    );
    return token;
  } catch (error) {
    console.log(error);
  }
};

// Create a new user
export const createUser = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    res.status(400).json({ message: "All fields are required" });
    return;
  }
  const userExists = await User.findOne({ $or: [{ email }, { username }] });
  if (userExists) {
    res.status(400).json({ message: "User already exists" });
    return;
  }
  const user = await User.create({ username, email, password });
  let token = null;
  if (user) {
    token = await generateToken(user._id);
  }
  const newUser = await User.findById(user._id).select("-password");
  res
    .status(201)
    .cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "strict",
    })
    .json({
      message: "User created successfully",
      user: newUser,
    });
});

export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400).json({ message: "All fields are required" });
    return;
  }
  const user = await User.findOne({ email });
  const isPasswordMatch = await user?.matchPassword(password);
  if (!user || !isPasswordMatch) {
    res.status(401).json({ message: "Invalid email or password" });
    return;
  }
  const token = await generateToken(user._id);
  const loggedInUser = await User.findById(user._id).select("-password");
  res
    .status(200)
    .cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })
    .json({
      message: "User logged in successfully",
      user: loggedInUser,
    });
});

//get user
export const getMe = asyncHandler(async (req, res) => {
  const user = req?.user || null;
  return res.json(user);
});

//logou user

export const logout = asyncHandler(async (req, res) => {
  res.cookie("token", "", {
    maxAge: 0,
  });
  res.status(200).json({
    message: "User logged out successfully",
  });
});
