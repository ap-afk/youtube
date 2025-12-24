import express from "express";
import Video from "../models/Video.model.js";
import Channel from "../models/Channel.model.js";
import { verifyToken } from "../middleware/auth.middleware.js";
import { upload } from "../utils/upload.js";

const router = express.Router();

/* ======================================================
   UPLOAD VIDEO / SHORT
   ====================================================== */
router.post(
  "/upload",
  verifyToken,
  upload.fields([
    { name: "video", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  async (req, res, next) => {
    try {
      const channel = await Channel.findOne({ owner: req.userId });
      if (!channel) {
        return res.status(403).json({ message: "Create channel first" });
      }

      const videoFile = req.files?.video?.[0];
      if (!videoFile) {
        return res.status(400).json({ message: "Video file is required" });
      }

      const thumbnailFile = req.files?.thumbnail?.[0];

      const video = await Video.create({
        title: req.body.title,
        description: req.body.description,
        videoUrl: videoFile.path,              // Cloudinary URL
        thumbnailUrl: thumbnailFile?.path,     // optional
        channel: channel._id,
        type: req.body.type || "video",
      });

      res.status(201).json(video);
    } catch (err) {
      console.error("UPLOAD ERROR:", err);
      next(err);
    }
  }
);

/* ======================================================
   GET ALL VIDEOS (HOME)
   ====================================================== */
router.get("/", async (req, res, next) => {
  try {
    const videos = await Video.find({ type: "video" })
      .populate("channel", "name avatar")
      .sort({ createdAt: -1 });

    res.json(videos);
  } catch (err) {
    next(err);
  }
});

/* ======================================================
   GET SHORTS
   ====================================================== */
router.get("/shorts", async (req, res, next) => {
  try {
    const shorts = await Video.find({ type: "short" })
      .populate("channel", "name avatar")
      .sort({ createdAt: -1 });

    res.json(shorts);
  } catch (err) {
    next(err);
  }
});

/* ======================================================
   GET SINGLE VIDEO (WATCH PAGE)
   ====================================================== */
router.get("/:id", async (req, res, next) => {
  try {
    const video = await Video.findById(req.params.id)
      .populate("channel", "name avatar");

    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    res.json(video);
  } catch (err) {
    next(err);
  }
});

/* ======================================================
   INCREMENT VIEWS
   ====================================================== */
router.put("/view/:id", async (req, res, next) => {
  try {
    const video = await Video.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    );

    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    res.json({ views: video.views });
  } catch (err) {
    next(err);
  }
});

export default router;
