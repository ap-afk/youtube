import { useState } from "react";
import API from "../utils/api";
import "../styles/upload.css";
import  { useNavigate } from 'react-router-dom'
const Upload = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("video");
  const [video, setVideo] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate()
  const submit = async (e) => {
    e.preventDefault();

    if (!video) {
      alert("Please select a video file");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("type", type);
      formData.append("video", video);

      if (type === "video" && thumbnail) {
        formData.append("thumbnail", thumbnail);
      }

      await API.post("/videos/upload", formData);

      navigate('/')

      // reset form
      setTitle("");
      setDescription("");
      setVideo(null);
      setThumbnail(null);
      setType("video");
    } catch (err) {
      alert(err.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-page">
      <form className="upload-card" onSubmit={submit}>
        <h2>Upload Video / Short</h2>

        {/* TITLE */}
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        {/* DESCRIPTION */}
        <textarea
          placeholder="Description"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {/* TYPE */}
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="video">Video</option>
          <option value="short">Short</option>
        </select>

        {/* VIDEO FILE */}
        <input
          type="file"
          accept="video/*"
          onChange={(e) => setVideo(e.target.files[0])}
          required
        />

        {/* THUMBNAIL (ONLY FOR VIDEO) */}
        {type === "video" && (
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setThumbnail(e.target.files[0])}
          />
        )}

        {/* SUBMIT */}
        <button type="submit" disabled={loading}>
          {loading ? "Uploading..." : "Upload"}
        </button>

        <p className="upload-note">
          Shorts should be vertical and under 60 seconds
        </p>
      </form>
    </div>
  );
};

export default Upload;
