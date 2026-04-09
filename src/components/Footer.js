import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/styles.css";

function Footer() {
  return (
    <footer className="footer text-center">
      <p>
        © {new Date().getFullYear()} MyPortfolio | All Rights Reserved | 
        <a href="#contact"> Contact Me</a>
      </p>
    </footer>
  );
}

export default Footer;