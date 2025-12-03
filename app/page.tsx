"use client";

import { useEffect, useState } from "react";

type SectionId = "home" | "projects";

export default function HomePage() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [swipeVisible, setSwipeVisible] = useState(true);

  // Body scroll lock als popup open is
  useEffect(() => {
    if (aboutOpen) {
      document.body.classList.add("lock");
    } else {
      document.body.classList.remove("lock");
    }

    return () => {
      document.body.classList.remove("lock");
    };
  }, [aboutOpen]);

  // Escape-toets om popup te sluiten
  useEffect(() => {
    if (!aboutOpen) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setAboutOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [aboutOpen]);

  // Sectie-detectie + swipe-hint gedrag
  useEffect(() => {
    function getVisibleHeight(el: HTMLElement) {
      const rect = el.getBoundingClientRect();
      const vhTop = 0;
      const vhBottom = window.innerHeight;
      const visibleTop = Math.max(rect.top, vhTop);
      const visibleBottom = Math.min(rect.bottom, vhBottom);
      return Math.max(0, visibleBottom - visibleTop);
    }

    function updateActiveSection() {
      const homeEl = document.getElementById("home");
      const projectsEl = document.getElementById("projects");
      if (!homeEl || !projectsEl) return;

      const homeVis = getVisibleHeight(homeEl);
      const projVis = getVisibleHeight(projectsEl);

      let best: SectionId;

      if (homeVis === 0 && projVis === 0) {
        best =
          window.scrollY < (homeEl.offsetHeight || 600) * 0.6
            ? "home"
            : "projects";
      } else if (homeVis >= projVis - 1) {
        best = "home";
      } else {
        best = "projects";
      }

      setActiveSection(best);
    }

    function updateSwipeHint() {
      const projects = document.getElementById("projects");
      if (!projects) return;

      const rect = projects.getBoundingClientRect();
      const screenH = window.innerHeight;

      if (rect.top < screenH * 0.8) {
        setSwipeVisible(false);
      } else {
        setSwipeVisible(true);
      }
    }

    function onScrollOrResize() {
      updateActiveSection();
      updateSwipeHint();
    }

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    window.addEventListener("load", onScrollOrResize as any);

    // Initieel
    onScrollOrResize();

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("load", onScrollOrResize as any);
    };
  }, []);

  function handleOpenAbout(
    e?: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>
  ) {
    if (e) e.preventDefault();
    setAboutOpen(true);
  }

  function handleCloseAbout() {
    setAboutOpen(false);
  }

  function handleGoHome(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleGoProjects(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <main>
      {/* Donkere achtergrond achter de popup */}
      {aboutOpen && (
        <div className="backdrop show" onClick={handleCloseAbout} />
      )}

      {/* Achtergrondringen */}
      <div className="rings" />

      {/* Navigatie */}
      <nav className="nav">
        <a
          href="#home"
          onClick={handleGoHome}
          className={activeSection === "home" ? "active" : ""}
        >
          Home
        </a>

        <a
          href="#about"
          onClick={handleOpenAbout}
          className={aboutOpen ? "active" : ""}
        >
          About me
        </a>

        <a
          href="#projects"
          onClick={handleGoProjects}
          className={activeSection === "projects" ? "active" : ""}
        >
          Projects
        </a>
      </nav>

      {/* HOME + kaart-stack */}
      <section id="home">
        <div className="wrap">
          <div className="stack">
            <div className="sheet s1" />
            <div className="sheet s2" />
            <div className="sheet s3" />

            {/* Deze sheet wordt de vergrote About-kaart */}
            <div className={`sheet s4 ${aboutOpen ? "expand" : ""}`}>
              {aboutOpen && (
                <div className="sheet-content show">
                  <button
                    className="sheet-close"
                    aria-label="Close"
                    onClick={handleCloseAbout}
                  >
                    ✕
                  </button>

                  <h2>About Joëlle de Vlam</h2>

                  <div className="sheet-grid">
                    <div className="sheet-text">
                      <p>
                        Hi and welcome to my portfolio. I enjoy designing, but
                        my main focus is on frontend development. I love
                        bringing ideas to life by building clean, user-friendly
                        web applications that work seamlessly and look visually
                        appealing.
                      </p>
                      <p>
                        I’m motivated by the challenge of creating digital
                        experiences that feel intuitive and engaging for users.
                        Whether it’s translating a concept into a functional
                        interface or polishing the final details, I enjoy
                        projects that combine creativity with technical
                        problem-solving.
                      </p>
                      <p>
                        Do you want to get in touch? Feel free to reach out via
                        the contact icons below!
                      </p>
                    </div>

                    <figure className="sheet-photo">
                      <img
                        src="/images/Hond.jpeg"
                        alt="Joëlle de Vlam — portrait"
                      />
                    </figure>
                  </div>

                  <div className="socials">
                    <a
                      href="https://www.linkedin.com/in/jo%C3%ABlle-de-vlam-989845303/"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                    >
                      <img src="/images/InBug-Black.png" alt="LinkedIn" />
                    </a>
                    <a
                      href="https://github.com/sjowel"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub"
                    >
                      <img src="/images/github-mark.png" alt="GitHub" />
                    </a>
                    <a
                      href="mailto:509583@student.fontys.nl"
                      aria-label="E-mail"
                    >
                      <img src="/images/email.png" alt="Email" />
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="sheet s5" />
            <div className="sheet s6" />

            {/* Hoofdkaart (zoals eerst) */}
            <div className="card">
              <h1>Joëlle de Vlam</h1>
              <p className="pill">💻 Frontend Developer &amp; Designer</p>
              <p className="lead">
                I enjoy designing, but my main focus is on frontend development.
                I like building clean, user-friendly web applications that not
                only work well but also look good.
              </p>
              <a href="#about" className="more" onClick={handleOpenAbout}>
                Learn more about me &gt;
              </a>

              <div className="socials">
                <a
                  href="https://www.linkedin.com/in/jo%C3%ABlle-de-vlam-989845303/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <img src="/images/InBug-Black.png" alt="LinkedIn" />
                </a>
                <a
                  href="https://github.com/sjowel"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <img src="/images/github-mark.png" alt="GitHub" />
                </a>
                <a
                  href="mailto:509583@student.fontys.nl"
                  aria-label="E-mail"
                >
                  <img src="/images/email.png" alt="Email" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS sectie blijft zoals je die al had */}
      <section id="projects" className="projects-section">
        <h2>Projects</h2>
        <div className="projects-grid">
          <div className="project-card">
            <img src="/images/Power2Go.jpeg" alt="Power2Go project" />
            <h3>Semester 1: Power2Go</h3>
            <p>I made a powerbank switch system for if your phone is empty.</p>
            <a href="/power2go" className="project-btn">
              Find out more
            </a>
          </div>

          <div className="project-card">
            <img src="/images/ZEKUR.webp" alt="ZEKUR redesign project" />
            <h3>Semester 2: ZEKUR redesign</h3>
            <p>I made a new better redesign for the ZEKUR website.</p>
            <a href="/zekur" className="project-btn">
              Find out more
            </a>
          </div>

          <div className="project-card">
            <img src="/images/KLETS.png" alt="KLETS! project" />
            <h3>Semester 3: KLETS!</h3>
            <p>I made a Dutch learning app for refugees.</p>
            <a href="/klets" className="project-btn">
              Find out more
            </a>
          </div>
        </div>
      </section>

      {/* Swipe hint onderaan, zichtbaar tot projects in beeld komt */}
      <div
        className="swipe"
        style={{
          opacity: swipeVisible ? 0.85 : 0,
          pointerEvents: "none",
        }}
      >
        <p>Swipe up</p>
        <div className="arrow">⌃</div>
      </div>
    </main>
  );
}
