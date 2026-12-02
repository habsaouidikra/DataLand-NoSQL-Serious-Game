import express from "express";
import Player from "../models/Player.js";
import Progress from "../models/Progress.js";

const router = express.Router();

// Save or update activity progress
router.post("/", async (req, res) => {
  try {
    const {
      playerId,
      town,
      activityType,
      score = 0,
      stars = 0,
      completed = false,
      failed = false
    } = req.body;

    if (!playerId || !town || !activityType) {
      return res.status(400).json({
        message: "playerId, town, and activityType are required"
      });
    }

    const existing = await Progress.findOne({ playerId, town, activityType });
    const attempts = (existing?.attempts || 0) + 1;

    let lockedUntil = existing?.lockedUntil || null;

    // Example lock rule: after 3 failed attempts, lock activity for 4 hours
    if (failed && attempts >= 3) {
      lockedUntil = new Date(Date.now() + 4 * 60 * 60 * 1000);
    }

    const progress = await Progress.findOneAndUpdate(
      { playerId, town, activityType },
      {
        score,
        stars,
        completed,
        attempts,
        lockedUntil
      },
      { new: true, upsert: true, runValidators: true }
    );

    const allProgress = await Progress.find({ playerId });
    const totalScore = allProgress.reduce((sum, item) => sum + item.score, 0);
    await Player.findByIdAndUpdate(playerId, { totalScore });

    res.status(201).json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get progress for one player
router.get("/:playerId", async (req, res) => {
  try {
    const progress = await Progress.find({ playerId: req.params.playerId }).sort({ updatedAt: -1 });
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
