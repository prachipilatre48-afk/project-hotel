import { Link } from "react-router-dom";
import "./navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>WEBSITE</h2>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/hotel">Hotel</Link>
        <Link to="/experience">Experience</Link>
        <Link to="/about">About Us</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}