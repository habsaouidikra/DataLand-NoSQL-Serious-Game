import mongoose from "mongoose";

const progressSchema = new mongoose.Schema(
  {
    playerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Player",
      required: true
    },
    town: {
      type: String,
      required: true,
      enum: ["redis", "mongodb", "cassandra", "neo4j"]
    },
    activityType: {
      type: String,
      required: true,
      enum: ["quiz", "drag-drop", "code-completion", "fix-error"]
    },
    score: {
      type: Number,
      default: 0
    },
    stars: {
      type: Number,
      default: 0,
      min: 0,
      max: 3
    },
    attempts: {
      type: Number,
      default: 0
    },
    completed: {
      type: Boolean,
      default: false
    },
    lockedUntil: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

progressSchema.index({ playerId: 1, town: 1, activityType: 1 }, { unique: true });

const Progress = mongoose.model("Progress", progressSchema);
export default Progress;
