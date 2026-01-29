import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  clerkUserId: { type: String, required: true, unique: true },
  email: String,
  likedImages: [{ type: mongoose.Schema.Types.ObjectId, ref: "Image" }]
}, { timestamps: true });

export default mongoose.model("User", userSchema);
