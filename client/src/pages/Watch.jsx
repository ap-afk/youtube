import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../utils/api";
import "../styles/watch.css";

const Watch = () => {
  const { id } = useParams();
  const [video, setVideo] = useState(null);

  useEffect(() => {
    const loadVideo = async () => {
      try {
        const res = await API.get(`/videos/${id}`);
        setVideo(res.data);

        // increment views
        await API.put(`/videos/view/${id}`);
      } catch (err) {
        console.error("Watch page error:", err);
      }
    };

    loadVideo();
  }, [id]);

  if (!video) {
    return <p style={{ padding: 20 }}>Loading video...</p>;
  }

  const channel = video.channel;

  return (
    <div className="watch">
      <div className="watch-video">
        <video
          src={video.videoUrl}
          controls
          autoPlay
          className="player"
        />
      </div>

      <h2 className="title">{video.title}</h2>

      <div className="watch-meta">
        <span>
          {video.views || 0} views •{" "}
          {new Date(video.createdAt).toDateString()}
        </span>
      </div>

      <div className="channel">
        <img
          src={channel?.avatar || "/avatar.png"}
          alt="channel"
          className="channel-avatar"
        />

        <div className="channel-info">
          <h4>{channel?.name || "Unknown channel"}</h4>
          <p>{video.description}</p>
        </div>
      </div>
    </div>
  );
};

export default Watch;
