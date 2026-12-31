"use client";
import { useEffect, useState } from "react";
import Lenis from "lenis";

const GITHUB_USER = "asmitbiswas";

const tech = ["Next.js", "React", "JavaScript", "CSS", "Linux", "Git"];
const projects = [
  ["NEXUS", "A premium productivity platform for developers (Under Construction)."],
  ["DevVault", "A modern developer reference hub (Under Construction)."],
];
const journey = [
  ["2025 to now", "Developer and designer", "Building real projects and improving every day."],
  ["2024 to 2025", "Freelance frontend developer", "Worked on client projects."],
  ["2023 to 2024", "Started learning development", "Exploring code and design."],
];

export default function Home() {
  const [total, setTotal] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/contributions")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => setTotal(d.total))
      .catch(() => setTotal(null));
  }, []);

  useEffect(() => {
    let lenis: Lenis | undefined;
    let frame = 0;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      lenis = new Lenis({ lerp: 0.09, anchors: true });
      const raf = (t: number) => {
        lenis?.raf(t);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    }
    document.documentElement.classList.add("js");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("on")),
      { rootMargin: "0px 0px -10% 0px" }
    );
    document.querySelectorAll("section").forEach((s) => io.observe(s));
    return () => {
      cancelAnimationFrame(frame);
      lenis?.destroy();
      io.disconnect();
    };
  }, []);

  return (
    <>
      <nav>
        <img src="/favicon.ico" alt="Logo" width={32} height={32} />
        <a className="h" href="#about">About</a>
        <a className="h" href="#work">Work</a>
        <a className="h" href="#graph">Graph</a>
        <a className="h" href="#journey">Experience</a>
        <a className="h" href="#skills">Capabilities</a>
        <a className="btn" href="#contact">Contact me</a>
      </nav>

      <header className="hero">
        <div>
          <span className="badge">● Open to new projects</span>
          <p>Hi, I’m</p>
          <h1>Asmit <br /><span>Biswas</span></h1>
          <p>Frontend developer, UI/UX enthusiast and creator</p>
          <div className="actions">
            <a className="btn" href="#work">View my work</a>
            <a className="btn ghost" href="#contact">Say hi</a>
          </div>
        </div>
      </header>

      <main>
        <section id="about">
          <div><h2>A young developer with big dreams.</h2></div>
          <div><p>I’m 13 yr old Asmit, a developer, designer and creator based in India. I love building things for the web, learning new technologies, and exploring code, design and music.</p></div>
        </section>

        <section id="skills">
          <div><h2>Tech stack</h2><p>Tools I work with.</p></div>
          <ul className="tech">
            {tech.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </section>

        <section id="work">
          <div><h2>My projects</h2><p>Things I’ve built.</p></div>
          <div className="cards">
            {projects.map(([name, text]) => (
              <article key={name}>
                <b>{name}</b>
                <h3>{name}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="graph">
          <div><h2>Contributions</h2><p>My GitHub activity over the past year.</p></div>
          <div>
            <p className="count">
              <strong>{total ?? "632"}</strong> contributions in the last year
            </p>
            <div className="graph">
              <img src={`https://ghchart.rshah.org/2f6b4a/${GITHUB_USER}`} alt="GitHub contribution graph" />
            </div>
          </div>
        </section>

        <section id="journey">
          <div><h2>My journey</h2><p>Learning, building, growing.</p></div>
          <div>
            <ul className="line">
              {journey.map(([year, title, text]) => (
                <li key={year}>
                  <span>{year}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
            <em>Keep coding.</em>
          </div>
        </section>

        <section id="contact">
          <div><h2>Let’s build something together.</h2><p>Have a question or want to say hi?</p></div>
          <div className="mail">
            <h3>Email me</h3>
            <a href="mailto:asmitbiswas1308@gmail.com">asmitbiswas1308@gmail.com</a>
          </div>
        </section>
      </main>

      <footer><strong>Asmit Biswas</strong>© 2026 Asmit Biswas</footer>
    </>
  );
}