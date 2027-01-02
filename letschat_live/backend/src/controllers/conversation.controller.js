import mongoose from "mongoose";
import Conversation from "../models/conversation.model.js";
import User from "../models/user.model.js";

// POST /api/conversations
export const getOrCreateConversation = async (req, res) => {
  const { requestedUserId } = req.body ?? {};
  const currentUserId = req.user._id;

  if (
    !mongoose.isValidObjectId(requestedUserId) ||
    requestedUserId === currentUserId.toString()
  ) {
    return res.status(400).json({ message: "A valid other user is required" });
  }
  if (!(await User.exists({ _id: requestedUserId }))) {
    return res.status(404).json({ message: "User not found" });
  }

  const participants = [currentUserId, requestedUserId];
  let conversation = await Conversation.findOne({
    participants: { $all: participants, $size: 2 },
  });
  if (!conversation) {
    conversation = await Conversation.create({ participants });
  }

  await conversation.populate("participants", "-password");
  res.status(200).json(conversation);
};

// GET /api/conversations
export const getConversations = async (req, res) => {
  const conversations = await Conversation.find({ participants: req.user._id })
    .populate("participants", "-password")
    .populate("lastMessage")
    .sort({ updatedAt: -1 }); // newest chat on top

  res.status(200).json(conversations);
};
