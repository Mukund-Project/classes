import mongoose from "mongoose";
import Message from "../models/message.model.js";
import Conversation from "../models/conversation.model.js";

const isParticipant = (conversation, userId) =>
  conversation.participants.some((id) => id.toString() === userId.toString());

// POST /api/messages
export const sendMessage = async (req, res) => {
  const { conversationId, text } = req.body ?? {};
  if (!mongoose.isValidObjectId(conversationId) || typeof text !== "string" || !text.trim()) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const conversation = await Conversation.findById(conversationId);
  if (!conversation) {
    return res.status(404).json({ message: "Conversation not found" });
  }
  if (!isParticipant(conversation, req.user._id)) {
    return res.status(403).json({ message: "You are not a participant of this conversation" });
  }

  const message = await Message.create({
    conversation: conversationId,
    sender: req.user._id,
    text,
  });

  conversation.lastMessage = message._id;
  await conversation.save(); // also moves the chat to the top
  res.status(201).json(message);
};

// GET /api/messages/:conversationId?before=<date>&limit=20
export const getMessages = async (req, res) => {
  const { conversationId } = req.params;
  const { before, limit } = req.query;

  if (!mongoose.isValidObjectId(conversationId)) {
    return res.status(400).json({ message: "Invalid conversation id" });
  }
  const conversation = await Conversation.findById(conversationId);
  if (!conversation) {
    return res.status(404).json({ message: "Conversation not found" });
  }
  if (!isParticipant(conversation, req.user._id)) {
    return res.status(403).json({ message: "You are not a participant of this conversation" });
  }

  const filter = { conversation: conversationId };
  if (before) filter.createdAt = { $lt: new Date(before) }; // older ones only

  const messages = await Message.find(filter)
    .sort({ createdAt: -1 }) // newest first, so limit keeps the newest
    .limit(parseInt(limit) || 20)
    .populate("sender", "username");

  res.status(200).json(messages.reverse()); // oldest first, to read it like a chat
};
