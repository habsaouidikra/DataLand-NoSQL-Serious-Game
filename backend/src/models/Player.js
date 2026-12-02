import mongoose from "mongoose";

const playerSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
      unique: true
    },
    totalScore: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

const Player = mongoose.model("Player", playerSchema);
export default Player;
