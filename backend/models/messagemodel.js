import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  senderId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  receiverId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  message: String,
}, { timestamps: true });

const Messages = mongoose.models.Message || mongoose.model("Message", messageSchema);
export default Messages;
