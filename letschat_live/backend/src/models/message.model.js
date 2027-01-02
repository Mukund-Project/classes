import mongoose from "mongoose";

const { ObjectId } = mongoose.Schema.Types;

const messageSchema = new mongoose.Schema(
  {
    conversation: { type: ObjectId, ref: "Conversation", required: true },
    sender: { type: ObjectId, ref: "User", required: true },
    text: { type: String, required: true },

    // for the ticks, used when we add live chat
    status: {
      type: String,
      enum: ["sent", "delivered", "read"],
      default: "sent",
    },
    deliveredTo: { type: [ObjectId], ref: "User", default: [] },
    seenBy: { type: [ObjectId], ref: "User", default: [] },
  },
  { timestamps: true }
);

const Message = mongoose.model("Message", messageSchema);

export default Message;
