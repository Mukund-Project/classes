import express from "express";
import { searchUser } from "../controllers/user.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/search", protect, searchUser);

export default router;
