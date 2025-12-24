import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Watch from "./pages/Watch";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Channel from "./pages/Channel";
import CreateChannel from "./pages/CreateChannel";
import Upload from './pages/Upload'
import Shorts from "./pages/Shorts";
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/watch/:id" element={<Watch />} />
        <Route path="/channel/:id" element={<Channel />} /> {/* 🔥 THIS WAS MISSING */}
        <Route path="/create-channel" element={<CreateChannel />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path='/upload' element={<Upload />} />
        <Route path="/shorts" element={<Shorts />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
