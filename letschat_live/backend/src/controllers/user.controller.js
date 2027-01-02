import mongoose from "mongoose";
import User from "../models/user.model.js";

export const getUsers = async (req, res) => {
  const query = String(req.query.query || "").trim();
  // treat the search text literally, not as a regex
  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const users = await User.find({
    username: { $regex: escapedQuery, $options: "i" },
  }).select("-password");
  res.json(users);
};

export const getUserById = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: "Invalid user id" });
  }

  const user = await User.findById(id).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

// GET /api/search/search?query=jane
export const searchUser = async (req, res) => {
  const { query } = req.query;
  if (typeof query !== "string" || !query.trim()) {
    return res.status(400).json({ message: "Search query is required" });
  }

  const name = query.trim();
  const escapedQuery = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const notMe = { _id: { $ne: req.user._id } };

  // the exact name first, then any name that contains the text
  const user =
    (await User.findOne({ username: name, ...notMe }).select("-password")) ||
    (await User.findOne({
      username: { $regex: escapedQuery, $options: "i" },
      ...notMe,
    }).select("-password"));

  if (!user) return res.status(404).json({ message: "User not found" });
  res.status(200).json(user);
};
