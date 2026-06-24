import "./porfolio.css";
import React from "react";
import { initScrollReveal } from "./porfolio.js";
import { useRef, useEffect } from "react";
import images from "./assets/images.js";

export default function Porfolio() {
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (sectionRef) => {
    if (sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const cleanup = initScrollReveal();
    return cleanup; // disconnects observer if component unmounts
  }, []);

  return (
    <div className="porfolio" id="porfolio">
      <div className="hero-page">
        <div className="porfolio-header">
          <button onClick={() => scrollToSection(aboutRef)}>About me</button>
          <button onClick={() => scrollToSection(projectsRef)}>Projects</button>
          <button onClick={() => scrollToSection(contactRef)}>
            Contact me
          </button>
        </div>
        <section className="introduction">
          <h1>TAKO MAKHATADZE</h1>
          <p>Frontend developer - React & JavaScript</p>
        </section>
      </div>

      <section ref={aboutRef} className="about-me reveal-on-scroll">
        <h2>About me</h2>
        <p>
          {" "}
          I am a self-taught frontend developer based in Tbilisi, Georgia. I
          build React apps with real Backend and i am activly looking for my
          first role of internship.
        </p>
      </section>

      <section ref={projectsRef} className="projects reveal-on-scroll">
        <div className="project-name">
          <h2>Kanban App</h2>
          <h3>Three key features</h3>
        </div>

        <div className="key-features">
          <div className="feature">
            <p>
              {" "}
              <b>Visual Kanban boards:</b> Create and organize boards, lists,
              and cards to map workflow and move tasks through stages.
            </p>
            <div className="image">
              <img src={images.dashboardPhoto} alt="Dashboard" />
            </div>
          </div>

          <div className="feature">
            <p>
              <b>Task managment & Tracking:</b> Add, edit, and remove tasks with
              details (descriptions, status, date ) and view progress on a
              dashboard
            </p>
            <div className="image">
              <video
                src={images.cardgif}
                autoPlay
                loop
                muted
                playsInline
              />{" "}
            </div>
            <div className="image">
              <img src={images.homePagePhoto} alt="Home Page" />
            </div>
          </div>

          <div className="feature">
            <p>
              <b>Secure Full-stack persistence:</b> User registration with data
              stored via a Node/Express and database so board persist across
              sessions.
            </p>
            <div className="image">
              <img src={images.loginPhoto} alt="Login" />
            </div>
            <div className="image">
              <img src={images.registerPhoto} alt="Register" />
            </div>
          </div>

          <div className="tech-tags">
            <p>React, JavaScript, Node.js, Express, MongoDB</p>
          </div>

          <div className="project-links">
            <a
              href="https://kanban-application-sluy.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="link-button"
            >
              Live demo
            </a>

            <a
              href="https://github.com/roter-mond6/kanban-application"
              target="_blank"
              rel="noreferrer"
              className="link-button"
            >
              Git
            </a>
          </div>
        </div>
      </section>

      <section className="skills">
        {/* add more skills */}
        <ul>
          <li>HTML/CSS</li>
          <li>JavaScript</li>
          <li>React</li>
          <li>Node.js</li>
          <li>MongoDB</li>
        </ul>
      </section>

      <section ref={contactRef} className="contact-me reveal-on-scroll">
        <a
          href="https://www.linkedin.com/in/tako-makhatadze-0606a7283/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
        <p>
          email:{" "}
          <a href="mailto:tako.makhatadze6@gmail.com">
            tako.makhatadze6@gmail.com
          </a>
        </p>
        <p>Phone: +995 551 00 57 87</p>
      </section>
    </div>
  );
}
