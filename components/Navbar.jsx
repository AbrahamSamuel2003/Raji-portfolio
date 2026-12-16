"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ["about", "projects", "experience", "skills", "contact"];
      const scrollPosition = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = document.getElementById(sections[i]);
        if (sec && sec.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          return;
        }
      }
      if (window.scrollY < 200) {
        setActiveSection("");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className={`nav ${isScrolled ? "scrolled" : ""}`} id="top">
      <a className="brand" href="#home" onClick={closeMenu}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/avatar.jpg" alt="Thanga Rajeshwari G" />
        <span>
          <b>THANGA RAJESHWARI G</b>
          <small>Android &amp; Full Stack Developer</small>
        </span>
      </a>

      <nav id="menu" className={isOpen ? "open" : ""}>
        <a
          href="#about"
          className={activeSection === "about" ? "active" : ""}
          onClick={closeMenu}
        >
          About
        </a>
        <a
          href="#projects"
          className={activeSection === "projects" ? "active" : ""}
          onClick={closeMenu}
        >
          Projects
        </a>
        <a
          href="#experience"
          className={activeSection === "experience" ? "active" : ""}
          onClick={closeMenu}
        >
          Experience
        </a>
        <a
          href="#skills"
          className={activeSection === "skills" ? "active" : ""}
          onClick={closeMenu}
        >
          Skills
        </a>
        <a
          href="#contact"
          className={activeSection === "contact" ? "active" : ""}
          onClick={closeMenu}
        >
          Contact
        </a>
      </nav>

      <a
        className="btn-resume"
        href="/assets/Thanga_Rajeshwari_G_Resume.pdf"
        download
      >
        Resume
      </a>

      <button
        className="burger"
        id="burger"
        aria-label="Menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span></span>
        <span></span>
      </button>
    </header>
  );
}
