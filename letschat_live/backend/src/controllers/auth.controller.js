import User from "../models/user.model.js";
import { generateToken } from "../utils/tokenhelper.js";

export const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body ?? {};

    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newUser = new User({ username, email, password });
    await newUser.save();

    res.status(201).json({
      message: "User registered successfully",
      User: { username: newUser.username, email, id: newUser._id },
    });
  } catch (error) {
    // 11000 = duplicate key: username and email are unique
    if (error.code === 11000) {
      return res.status(409).json({ message: "Username or email already taken" });
    }
    console.error("Error registering user:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body ?? {};

  // text only: an object here could change the database query
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "All fields are required" });
  }

  const user = await User.findOne({ email });
  const isValid = user && (await user.comparePassword(password));
  if (!isValid) {
    return res.status(401).json({ message: "Wrong email or password" });
  }

  res.status(200).json({
    message: "User logged in successfully",
    User: { username: user.username, email, id: user._id, token: generateToken(user) },
  });
};

export const getMe = (req, res) => {
  res.status(200).json({ user: req.user }); // set by protect
};
