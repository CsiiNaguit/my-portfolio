import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Navbar({ onNavigate }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <a className="navbar-brand" href="#home" onClick={() => onNavigate("home")}>
          My Portfolio
        </a>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item" onClick={() => onNavigate("home")}>
              <span className="nav-link">Home</span>
            </li>
            <li className="nav-item" onClick={() => onNavigate("projects")}>
              <span className="nav-link">Projects</span>
            </li>
            <li className="nav-item" onClick={() => onNavigate("about")}>
              <span className="nav-link">About</span>
            </li>
            <li className="nav-item" onClick={() => onNavigate("contact")}>
              <span className="nav-link">Contact</span>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
