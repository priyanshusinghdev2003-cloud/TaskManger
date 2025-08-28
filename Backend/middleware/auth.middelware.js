import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../utils/constant.js";
import User from "../models/user.models.js";

const userAuth = async (req, res, next) => {
  const token = req.cookies?.token;
  try {
    if (!token) {
      return res
        .status(401)
        .json({ error: "Authentication failed token not foounded" });
    }
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res
        .status(401)
        .json({ error: "Authentication failed user not found" });
    }
    req.user = user;
    next();
  } catch (error) {
    console.log(error);
    return res.status(401).json({ error: "Authentication failed" });
  }
};
export default userAuth;
