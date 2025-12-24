import express from "express";
import mongoose from "mongoose";
import Channel from "../models/Channel.model.js";
import Video from "../models/Video.model.js";
import { verifyToken } from "../middleware/auth.middleware.js";
import { upload } from "../utils/upload.js";

const router = express.Router();

/* ======================================================
   CREATE CHANNEL
   ====================================================== */
router.post(
  "/create",
  verifyToken,
  upload.fields([
    { name: "avatar", maxCount: 1 },
    { name: "banner", maxCount: 1 },
  ]),
  async (req, res, next) => {
    try {
      const exists = await Channel.findOne({ owner: req.userId });
      if (exists) {
        return res.status(400).json({ message: "Channel already exists" });
      }

      if (!req.files?.avatar) {
        return res.status(400).json({ message: "Avatar is required" });
      }

      const channel = await Channel.create({
        owner: req.userId,
        name: req.body.name,
        description: req.body.description,
        avatar: req.files.avatar[0].path,
        banner: req.files?.banner?.[0]?.path,
      });

      res.status(201).json(channel);
    } catch (err) {
      next(err);
    }
  }
);

/* ======================================================
   CHECK LOGGED-IN USER CHANNEL
   ====================================================== */
router.get("/me/check", verifyToken, async (req, res, next) => {
  try {
    const channel = await Channel.findOne({ owner: req.userId });

    if (!channel) {
      return res.json({ hasChannel: false });
    }

    res.json({
      hasChannel: true,
      channelId: channel._id,
    });
  } catch (err) {
    next(err);
  }
});

/* ======================================================
   GET CHANNEL BY ID (WITH VIDEOS)
   ====================================================== */
router.get("/:id", async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid channel ID" });
    }

    const channel = await Channel.findById(req.params.id);
    if (!channel) {
      return res.status(404).json({ message: "Channel not found" });
    }

    const videos = await Video.find({ channel: channel._id })
      .populate("channel", "name avatar")
      .sort({ createdAt: -1 });

    res.json({
      _id: channel._id,
      name: channel.name,
      avatar: channel.avatar,
      banner: channel.banner,
      description: channel.description,
      createdAt: channel.createdAt,
      videos,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
