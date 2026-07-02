import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  isRead: {
    type: Boolean,
    default: false, // Default is false when a new message comes in
  }
}, { timestamps: true }); // Automatically adds createdAt and updatedAt dates

export default mongoose.model('Message', messageSchema);
