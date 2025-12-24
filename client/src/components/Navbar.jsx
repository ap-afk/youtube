import { Link } from "react-router-dom";
import "../styles/navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* LEFT */}
      <div className="nav-left">
        <Link to="/" className="logo">
          ▶ OMNI<span>Tube</span>
        </Link>
      </div>

      {/* CENTER */}
      <div className="nav-center">
        <input
          type="text"
          placeholder="Search"
          className="search-input"
        />
      </div>

      {/* RIGHT */}
      <div className="nav-right">
        <Link to="/shorts" className="nav-link">Shorts</Link>
        <Link to="/upload" className="upload-btn">Upload</Link>
        <img
          src="/avatar.png"
          alt="user"
          className="nav-avatar"
        />
      </div>
    </nav>
  );
};

export default Navbar;
