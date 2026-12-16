"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [typedText, setTypedText] = useState("an Android Developer");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const roles = ["an Android Developer", "a Full Stack Developer"];
    let r = 0;
    let i = roles[0].length;
    let del = true;
    let timerId;

    const tick = () => {
      const word = roles[r];
      i += del ? -1 : 1;
      setTypedText(word.slice(0, i));

      let wait = del ? 45 : 90;
      if (!del && i === word.length) {
        del = true;
        wait = 1800;
      } else if (del && i === 0) {
        del = false;
        r = (r + 1) % roles.length;
        wait = 300;
      }
      timerId = setTimeout(tick, wait);
    };

    timerId = setTimeout(tick, 2200);
    return () => clearTimeout(timerId);
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-text reveal">
        <span className="badge">WELCOME TO MY PORTFOLIO</span>
        <h1>
          Thanga<br />
          <em>Rajeshwari G</em>
        </h1>
        <p className="role">
          I am <strong id="typed">{typedText}</strong>
          <i className="caret"></i>
        </p>
        <div className="tags">
          <span>Kotlin</span>
          <span>Firebase</span>
          <span>Full Stack Web</span>
        </div>
        <p className="lead">
          Final-year MCA student building Android apps with Kotlin and Firebase, backed by a strong web foundation in HTML, CSS, JavaScript, PHP and MySQL. Based in <strong>Tenkasi</strong>.
        </p>
        <div className="actions">
          <a className="btn primary" href="#projects">
            Explore Projects &rarr;
          </a>
          <a className="btn ghost" href="#contact">
            Contact Me
          </a>
          <a
            className="btn link"
            href="/assets/Thanga_Rajeshwari_G_Resume.pdf"
            download
          >
            &darr; Download Resume
          </a>
        </div>
        <div className="stats">
          <div>
            <b>2</b> Projects
          </div>
          <div>
            <b>Android</b> Kotlin &amp; Firebase
          </div>
          <div>
            <b>MCA</b> 2025 – 2027
          </div>
        </div>
      </div>

      <div className="hero-photo reveal reveal-scale delay-2">
        <div className="blob"></div>
        <figure className="frame">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/photo.jpg" alt="Portrait of Thanga Rajeshwari G" />
        </figure>
        <div className="namecard">
          <strong>THANGA RAJESHWARI</strong>
          <span>Android &amp; Full Stack Developer</span>
        </div>
      </div>
    </section>
  );
}
