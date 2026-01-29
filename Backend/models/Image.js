import mongoose from 'mongoose';

const imageSchema = new mongoose.Schema({
  url: { type: String, required: true },
  title: { type: String, required: true },
  publicId: { type: String, required: true },
  uploadedBy: { type: String, required: true },
  likes: [{ type: String }],
  likeCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

// Change this line:
export default mongoose.model('Image', imageSchema);