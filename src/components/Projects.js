import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/styles.css";

function Projects() {
  const [selected, setSelected] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Disaster Response Mobile Application",
      image: "/Disaster.png", 
      description:
        "A mobile app designed to streamline disaster reporting and response coordination. It enables users to send real-time alerts, track emergency resources, and connect with responders using integrated GPS and communication tools.",
      tech: "React Native, Firebase, Google Maps API",
    },
    {
      id: 2,
      title: "JobNest: Online Job Application Portal",
      image: "/Jobnest.png",
      description:
        "A web-based platform connecting job seekers and employers through a secure, user-friendly interface. Features include job posting, resume uploads, and smart search filtering for faster hiring and application tracking.",
      tech: "ReactJS, Node.js, MySQL, Express.js",
    },
    {
      id: 3,
      title: "DentiCare: Appointment & Monitoring System",
      image: "/Denticare.png", 
      description:
        "A customized web system for Reyes Dental Clinic that automates appointment scheduling, patient monitoring, and data analytics. It includes predictive insights to assist dentists in identifying oral health risks.",
      tech: "Django, ReactJS, SQLite, Machine Learning",
    },
  ];

  return (
    <section className="projects text-center" id="projects">
      <div className="container">
        <h2 className="section-title mb-5">My Projects</h2>

        <div className="row">
          {projects.map((p) => (
            <div key={p.id} className="col-md-4 mb-4">
              <div className="card project-card h-100 shadow-sm">
                <img
                  src={p.image}
                  alt={p.title}
                  className="card-img-top project-image"
                />
                <div className="card-body text-start">
                  <h5 className="card-title">{p.title}</h5>
                  <p className="card-text">{p.description}</p>
                  <p className="tech-stack">
                    <strong>Technologies:</strong> {p.tech}
                  </p>
                  <button
                    className="btn btn-primary btn-sm mt-2"
                    onClick={() => setSelected(p)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selected && (
          <div className="project-modal">
            <div className="modal-content shadow">
              <span className="close-btn" onClick={() => setSelected(null)}>
                &times;
              </span>
              <img
                src={selected.image}
                alt={selected.title}
                className="modal-img"
              />
              <h3>{selected.title}</h3>
              <p>{selected.description}</p>
              <p>
                <strong>Technologies:</strong> {selected.tech}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
