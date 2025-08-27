import { Link, useLocation } from "react-router-dom";
import "../index.css";

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="fancy-navbar">
      <div className="nav-logo">MyPortfolio_</div>
      <div className="nav-left">
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>Home</Link>
        <Link to="/about" className={location.pathname === "/about" ? "active" : ""}>About</Link>
      </div>
      <div className="nav-right">
        <Link to="/project" className={location.pathname === "/project" ? "active" : ""}>Projects</Link>
        <Link to="/contact" className={location.pathname === "/contact" ? "active" : ""}>Contact</Link>
      </div>
    </nav>
  );
}

