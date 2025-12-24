import { useState } from "react";
import API from "../utils/api";
import "../styles/createChannel.css";

const CreateChannel = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [avatar, setAvatar] = useState(null);

  const submit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("avatar", avatar);

    try {
      await API.post("/channels/create", formData);
      alert("Channel created");
    } catch (err) {
      alert("Failed to create channel");
    }
  };

  return (
    <div className="create-channel-container">
      <form className="create-channel-card" onSubmit={submit}>
        <h2>Create Channel</h2>

        <input
          placeholder="Channel name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <textarea
          placeholder="Channel description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input type="file" onChange={(e) => setAvatar(e.target.files[0])} />

        <button>Create Channel</button>
      </form>
    </div>
  );
};

export default CreateChannel;
