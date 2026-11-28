import { useRef } from "react";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { projects } from "../data/projects";
import { profile } from "../data/profile";
import "../styles/project.css";

function ProjectCard({ project, index }) {
  const ref = useRef(null);

  const onMove = (e) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const s = ref.current.style;
    s.setProperty("--ry", `${(x - 0.5) * 8}deg`);
    s.setProperty("--rx", `${(0.5 - y) * 8}deg`);
    s.setProperty("--mx", `${x * 100}%`);
    s.setProperty("--my", `${y * 100}%`);
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.setProperty("--rx", "0deg");
    ref.current.style.setProperty("--ry", "0deg");
  };

  return (
    <li>
      <article className="project-card" ref={ref} onPointerMove={onMove} onPointerLeave={onLeave}>
        <div className="project-media">
          <img src={project.image} alt={project.alt} loading="lazy" decoding="async" />
          <span className="project-num">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <div className="project-body">
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <ul className="tags" aria-label="Technologies used">
            {project.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="project-links">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                <FiGithub aria-hidden="true" /> GitHub
              </a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                <FiExternalLink aria-hidden="true" /> Demo
              </a>
            )}
          </div>
        </div>
      </article>
    </li>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section section-alt" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Featured projects</span>
          <h2 id="projects-title" className="section-title">
            Some of My Recent Work
          </h2>
        </div>

        <ul className="project-grid">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </ul>

        <div className="projects-more">
          <a href={profile.showcaseUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            View All projects <FiExternalLink aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
