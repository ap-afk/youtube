import { useEffect, useState } from "react";
import API from "../utils/api";
import VideoCard from "../components/VideoCard";
import "../styles/home.css";

const Home = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await API.get("/videos");
        setVideos(res.data);
      } catch (err) {
        console.error("Failed to load videos");
      }
    };

    fetchVideos();
  }, []);

  return (
    <div className="home">
      <div className="video-grid">
        {videos.map((video) => (
          <VideoCard key={video._id} video={video} />
        ))}
      </div>
    </div>
  );
};

export default Home;
