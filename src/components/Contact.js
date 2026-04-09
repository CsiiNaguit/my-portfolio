import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/styles.css";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${form.name}, your message has been sent!`);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="contact" id="contact">
      <div className="container py-5">
        <h2 className="text-center mb-4 section-title">Get In Touch</h2>
        <p className="text-center text-muted mb-5 lead">
          I’m always open to new opportunities, collaborations, and tech
          discussions. Feel free to reach out — I’ll respond as soon as I can!
        </p>

        <div className="row justify-content-center mb-5">
          <div className="col-md-4 mb-3">
            <div className="contact-card shadow-sm p-4 text-center rounded">
              <i className="bi bi-envelope-fill contact-icon"></i>
              <h5>Email</h5>
              <p className="text-muted mb-1">christian.ignacio@clsu2.edu.ph</p>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="contact-card shadow-sm p-4 text-center rounded">
              <i className="bi bi-linkedin contact-icon"></i>
              <h5>LinkedIn</h5>
              <a
                href="https://www.linkedin.com/in/christian-ignacio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-decoration-none text-muted"
              >
                linkedin.com/in/christian-ignacio
              </a>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="contact-card shadow-sm p-4 text-center rounded">
              <i className="bi bi-github contact-icon"></i>
              <h5>GitHub</h5>
              <a
                href="https://github.com/christianignacio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-decoration-none text-muted"
              >
                github.com/christianignacio
              </a>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="contact-form mx-auto p-4 shadow-lg rounded"
          style={{ maxWidth: "600px" }}
        >
          <div className="mb-3">
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <textarea
              name="message"
              rows="4"
              className="form-control"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
