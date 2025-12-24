import { useEffect, useState } from "react";
import API from "../utils/api";
import "../styles/shorts.css";

const Shorts = () => {
  const [shorts, setShorts] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    API.get("/videos/shorts").then((res) => {
      setShorts(res.data);
    });
  }, []);

  const next = () => {
    if (index < shorts.length - 1) setIndex(index + 1);
  };

  const prev = () => {
    if (index > 0) setIndex(index - 1);
  };

  if (!shorts.length) return <p>Loading shorts...</p>;

  const short = shorts[index];

  return (
    <div className="shorts">
      <video
        src={short.videoUrl}
        autoPlay
        loop
        controls={false}
        className="short-video"
        onEnded={next}
      />

      <div className="short-overlay">
        <div className="short-channel">
          <img src={short.channel?.avatar || "/avatar.png"} />
          <span>{short.channel?.name}</span>
        </div>
      </div>

      <div className="short-nav">
        <button onClick={prev}>⬆</button>
        <button onClick={next}>⬇</button>
      </div>
    </div>
  );
};

export default Shorts;
