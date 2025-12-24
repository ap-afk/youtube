import { useState } from "react";
import API from "../utils/api";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [avatar, setAvatar] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("username", username);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("avatar", avatar);

    await API.post("/auth/register", formData);
    alert("Signup successful");
  };

  return (
    <form onSubmit={submit} style={{ padding: 20 }}>
      <h2>Signup</h2>
      <input placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input
        placeholder="Password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <input type="file" onChange={(e) => setAvatar(e.target.files[0])} />
      <button>Signup</button>
    </form>
  );
};

export default Signup;
