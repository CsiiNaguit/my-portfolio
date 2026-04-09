import React, { useState } from "react";
import Navbar from "./components/navbar";
import Home from "./components/Home";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./styles/styles.css";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div>
      <Navbar onNavigate={setPage} />

      {page === "home" && <Home onNavigate={setPage} />}
      {page === "projects" && <Projects />}
      {page === "about" && <About />}
      {page === "contact" && <Contact />}

      <Footer />
    </div>
  );
}

export default App;
