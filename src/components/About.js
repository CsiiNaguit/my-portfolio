import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/styles.css";

class About extends Component {
  render() {
    return (
      <section className="about" id="about">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-md-5 mb-4 mb-md-0 text-center">
              <img
                src="/2x2__2_-removebg-preview.png"
                alt="Profile"
                className="img-fluid rounded-circle shadow-lg about-img"
              />
            </div>

            <div className="col-md-7 text-md-start text-center">
              <h2 className="section-title mb-3">About Me</h2>
              <p className="lead text-muted mb-4">
                Hello! I’m <strong>Christian Ignacio</strong>, a passionate
                full-stack web developer who loves turning ideas into functional,
                user-friendly, and visually appealing web applications.
                I enjoy building systems that make people’s work easier —
                from business dashboards to intelligent predictive tools.
              </p>

              <p className="text-muted">
                My approach focuses on clean code, modern design, and
                practical functionality. I have hands-on experience in both
                frontend and backend technologies, and I’m always eager to learn
                new frameworks and tools to stay ahead in the tech world.
              </p>

              <div className="skills mt-4">
                <h5 className="fw-bold mb-3">Technical Skills</h5>
                <div className="d-flex flex-wrap justify-content-md-start justify-content-center">
                  <span className="badge bg-primary m-1">ReactJS</span>
                  <span className="badge bg-primary m-1">Node.js</span>
                  <span className="badge bg-primary m-1">Laravel</span>
                  <span className="badge bg-primary m-1">MySQL</span>
                  <span className="badge bg-primary m-1">Django</span>
                  <span className="badge bg-primary m-1">Python</span>
                  <span className="badge bg-primary m-1">Bootstrap</span>
                  <span className="badge bg-primary m-1">Django</span>
                  <span className="badge bg-primary m-1">PHP</span>
                  <span className="badge bg-primary m-1">Java</span>
                  <span className="badge bg-primary m-1">C</span>
                </div>
              </div>

              <div className="mt-4">
                <a
                  href="/resume.docx"
                  className="btn btn-outline-primary btn-lg mt-3"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View My Resume
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="about-bg-overlay"></div>
      </section>
    );
  }
}

export default About;
