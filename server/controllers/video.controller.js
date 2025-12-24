import Video from "../models/Video.model.js";

export const uploadVideoController = async (req, res) => {
  try {
    const { title, description } = req.body;

    const videoUrl = req.files.video[0].path;
    const thumbnailUrl = req.files.thumbnail[0].path;

    const video = await Video.create({
      title,
      description,
      videoUrl,
      thumbnailUrl,
      user: req.userId,
    });

    res.status(201).json(video);
  }catch (err) {
  console.error("VIDEO UPLOAD ERROR:", err); // 👈 debug
  res.status(500).json({
    message: err.message || "Video upload failed",
  });
}

};

export const getAllVideos = async (req, res) => {
  const videos = await Video.find().populate("user", "username avatar");
  res.json(videos);
};
