import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "./cloudinary.js";

const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    if (file.fieldname === "video") {
      return {
        folder: "youtube-clone/videos",
        resource_type: "video",
        allowed_formats: ["mp4", "mov", "avi"],
      };
    }

    if (file.fieldname === "thumbnail") {
      return {
        folder: "youtube-clone/thumbnails",
        resource_type: "image",
        allowed_formats: ["jpg", "jpeg", "png"], // ✅ FIX
      };
    }
  },
});

export const uploadVideo = multer({ storage });
