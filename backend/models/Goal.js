import mongoose from "mongoose"

const goalSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  title: {
    type: String,
    required: true
  },

  targetAmount: {
    type: Number,
    required: true
  },

  savedAmount: {
    type: Number,
    default: 0
  }

}, { timestamps: true })

export default mongoose.model("Goal", goalSchema)