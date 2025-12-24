import mongoose from "mongoose";

const channelSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    avatar: {
      type: String,
      required: true,
    },
    banner: {
      type: String,
      default:
        "https://images.unsplash.com/photo-1765871321198-30fffc41e605?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    description: {
      type: String,
    },
  },
  { timestamps: true }
);

/* ✅ EXPORT MONGOOSE MODEL (THIS WAS MISSING) */
const Channel = mongoose.model("Channel", channelSchema);

export default Channel;
