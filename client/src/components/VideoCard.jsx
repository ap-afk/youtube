import { Link } from "react-router-dom";
import "../styles/videoCard.css";

const VideoCard = ({ video }) => {
  const channel = video.channel;

  return (
    <Link to={`/watch/${video._id}`} className="video-card">
      <img
        src={video.thumbnailUrl}
        alt={video.title}
        className="thumbnail"
      />

      <div className="video-info">
        <img
          src={channel?.avatar || "/avatar.png"}
          className="channel-avatar"
          alt="channel"
        />

        <div className="video-text">
          <h4>{video.title}</h4>

          <p className="channel-name">
            {channel?.name || "Unknown channel"}
          </p>

          <span className="meta">
            {video.views || 0} views •{" "}
            {new Date(video.createdAt).toDateString()}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default VideoCard;
