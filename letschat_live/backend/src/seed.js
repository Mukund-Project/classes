import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import User from "./models/user.model.js";
import Conversation from "./models/conversation.model.js";
import Message from "./models/message.model.js";

// use the user if it exists, create it if not
const getUser = async (username, email) => {
  const user = await User.findOne({ username });
  return user ?? User.create({ username, email, password: "temp123" });
};

try {
  await connectDB();

  const john = await getUser("johndoe", "john@test.com");
  const jane = await getUser("janedoe", "jane@test.com");

  const chat = await Conversation.create({ participants: [john._id, jane._id] });
  const message = await Message.create({
    conversation: chat._id,
    sender: john._id,
    text: "Hi Jane!",
  });

  const plain = await Message.findById(message._id);
  console.log("Without populate:", plain.sender);

  const full = await Message.findById(message._id).populate("sender", "username");
  console.log("With populate:", full.sender);
} catch (error) {
  console.error("Error seeding data:", error);
} finally {
  await mongoose.disconnect(); // or the script never ends
}
