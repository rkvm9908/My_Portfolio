import { useRef } from "react";
import { FiArrowUpRight, FiDownload, FiGithub, FiLinkedin } from "react-icons/fi";
import { heroTech } from "../data/skills";
import { profile } from "../data/profile";
import profilePic from "../assets/images/profile_pic.png";
import resume from "../assets/resume/MATHUPRASANTH_R_K_RESUME.pdf";
import "../styles/hero.css";

const codeLines = [
  [["k", "const "], ["v", "developer"], ["p", " = {"]],
  [["p", "  name: "], ["s", '"Mathuprasanth"'], ["p", ","]],
  [["p", "  role: "], ["s", '"Python Dev"'], ["p", ","]],
  [["p", "  stack: ["], ["s", '"Python"'], ["p", ", "], ["s", '"Flask"'], ["p", "],"]],
  [["p", "  goal: "], ["s", '"Full Stack"'], ["p", ","]],
  [["p", "};"]],
];

export default function Hero() {
  const stageRef = useRef(null);

  const handleMove = (e) => {
    if (e.pointerType !== "mouse" || !stageRef.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    stageRef.current.style.setProperty("--ry", `${x * 12}deg`);
    stageRef.current.style.setProperty("--rx", `${-y * 12}deg`);
  };

  const reset = () => {
    if (!stageRef.current) return;
    stageRef.current.style.setProperty("--ry", "0deg");
    stageRef.current.style.setProperty("--rx", "0deg");
  };

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">I’m a Python Developer</span>
          <h1 id="hero-title">
            Hi, I’m <span className="grad-text">{profile.name}</span>
            <span className="hero-line">I build web apps with Python.</span>
          </h1>
          <p className="hero-desc">
            Python Developer and M.Sc Information Technology postgraduate, building
            responsive, scalable and user-friendly web applications with Flask,
            Django and modern web technologies.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View My Work <FiArrowUpRight aria-hidden="true" />
            </a>
            <a href={resume} download={profile.resumeFileName} className="btn btn-outline">
              Download CV <FiDownload aria-hidden="true" />
            </a>
          </div>

          <div className="hero-tech">
            <p className="hero-tech-label">Technologies I work with</p>
            <ul>
              {heroTech.map(({ name, Icon, color }) => (
                <li key={name} title={name}>
                  <Icon style={{ color }} aria-hidden="true" />
                  <span className="sr-only">{name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-social">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
              <FiGithub />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
              <FiLinkedin />
            </a>
          </div>
        </div>

        <div className="hero-visual" onPointerMove={handleMove} onPointerLeave={reset}>
          <div className="stage" ref={stageRef}>
            <div className="portrait-circle" />
            <div className="portrait-photo">
              <img
                src={profilePic}
                alt="Portrait of Mathuprasanth R K, Python Developer"
                loading="eager"
                decoding="async"
              />
            </div>
            <div className="code-card" aria-hidden="true">
              <div className="code-head">
                <span>&lt;/&gt; Code</span>
                <i className="live-dot" />
              </div>
              <pre>
                {codeLines.map((line, i) => (
                  <div className="code-line" key={i}>
                    {line.map(([cls, text], j) => (
                      <span className={`c-${cls}`} key={j}>
                        {text}
                      </span>
                    ))}
                  </div>
                ))}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
