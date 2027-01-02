import "dotenv/config"; // load .env first
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import logger from "./middlewares/logger.js";
import errorHandler from "./middlewares/errorHandler.js";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import userSearchRoutes from "./routes/user.search.routes.js";
import conversationRoutes from "./routes/conversation.route.js";
import messageRoutes from "./routes/messages.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(logger);
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "letsChat backend is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/search", userSearchRoutes);
app.use("/api/conversations", conversationRoutes);
app.use("/api/messages", messageRoutes);

// no route matched
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use(errorHandler); // always last

connectDB(); // connect to MongoDB

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
