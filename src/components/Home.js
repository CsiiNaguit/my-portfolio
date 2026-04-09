import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/styles.css"; 

function Home({ onNavigate }) {
  return (
    <section className="home d-flex align-items-center" id="home">
      <div className="container text-start">
        <div className="row align-items-center">
          <div className="col-md-7 pe-md-5">
            <p className="welcome-text">WELCOME TO MY WORLD</p>
            <h1>
              Hi, I'm <span className="highlight">Christian James N. Ignacio</span>
              <br />
              a <span className="highlight">BSIT Student</span> majoring in{" "}
              <span className="highlight">Systems Development</span>.
            </h1>
            <p className="mt-3 description">
              I’m passionate about building efficient systems and modern web
              applications. I specialize in React and web development and love
              transforming ideas into interactive digital experiences.
            </p>

            <div className="mt-4">
              <button
                className="btn btn-primary me-3"
                onClick={() => onNavigate("projects")}
              >
                View My Work
              </button>
              <button
                className="btn btn-outline-primary"
                onClick={() => onNavigate("contact")}
              >
                Contact Me
              </button>
            </div>
          </div>

          <div className="col-md-5 text-center mt-5 mt-md-0">
            <img
              src="/2x2__2_-removebg-preview.png"
              alt="Christian James N. Ignacio"
              className="img-fluid profile-rect"
            />
          </div>
        </div>
      </div>
    </section>
  );
}


export default Home;
