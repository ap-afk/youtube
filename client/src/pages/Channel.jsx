import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../utils/api";
import VideoCard from "../components/VideoCard";
import "../styles/channel.css";

const Channel = () => {
  const { id } = useParams();
  const [channel, setChannel] = useState(null);
  const [tab, setTab] = useState("videos"); // videos | about

  useEffect(() => {
    const fetchChannel = async () => {
      const res = await API.get(`/channels/${id}`);
      setChannel(res.data);
    };
    fetchChannel();
  }, [id]);

  if (!channel) return <p style={{ padding: 20 }}>Loading channel...</p>;

  return (
    <div className="channel-page">
      {/* BANNER */}
      <div
        className="channel-banner"
        style={{ backgroundImage: `url(${channel.banner})` }}
      >
        <div className="channel-banner-content">
          <img src={channel.avatar} alt="avatar" />
          <div>
            <h2>{channel.name}</h2>
            <p>{channel.videos?.length || 0} videos</p>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="channel-tabs">
        <button
          className={tab === "videos" ? "active" : ""}
          onClick={() => setTab("videos")}
        >
          Videos
        </button>
        <button
          className={tab === "about" ? "active" : ""}
          onClick={() => setTab("about")}
        >
          About
        </button>
      </div>

      {/* TAB CONTENT */}
      {tab === "videos" && (
        <div className="video-grid">
          {channel.videos?.map((video) => (
            <VideoCard key={video._id} video={video} />
          ))}
        </div>
      )}

      {tab === "about" && (
        <div className="channel-about">
          <h3>About</h3>
          <p>{channel.description || "No description added yet."}</p>
          <p className="joined">
            Joined {new Date(channel.createdAt).toDateString()}
          </p>
        </div>
      )}
    </div>
  );
};

export default Channel;
