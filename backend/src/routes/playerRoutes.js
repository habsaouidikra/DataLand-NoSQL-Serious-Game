import express from "express";
import Player from "../models/Player.js";

const router = express.Router();

// Create or return an existing player
router.post("/", async (req, res) => {
  try {
    const { username } = req.body;

    if (!username) {
      return res.status(400).json({ message: "username is required" });
    }

    let player = await Player.findOne({ username });

    if (!player) {
      player = await Player.create({ username });
    }

    res.status(201).json(player);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all players
router.get("/", async (req, res) => {
  try {
    const players = await Player.find().sort({ totalScore: -1 });
    res.json(players);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get one player
router.get("/:id", async (req, res) => {
  try {
    const player = await Player.findById(req.params.id);

    if (!player) {
      return res.status(404).json({ message: "Player not found" });
    }

    res.json(player);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
