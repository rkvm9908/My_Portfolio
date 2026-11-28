import { useEffect, useRef, useState } from "react";
import { skills, extraTools } from "../data/skills";
import "../styles/skills.css";

export default function Skills() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">My skills</span>
          <h2 id="skills-title" className="section-title">
            Technologies I Use
          </h2>
        </div>

        <ul className={`skill-grid${seen ? " in-view" : ""}`} ref={ref}>
          {skills.map(({ name, Icon, color, level }) => (
            <li key={name} className="skill">
              <div className="skill-top">
                <span className="skill-name">
                  <Icon style={{ color }} aria-hidden="true" />
                  {name}
                </span>
                <span className="skill-level">{level}%</span>
              </div>
              <div
                className="skill-bar"
                role="progressbar"
                aria-label={`${name} proficiency`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={level}
              >
                <span style={{ "--w": `${level}%` }} />
              </div>
            </li>
          ))}
        </ul>

        <p className="skill-extra">
          Also working with: {extraTools.join(", ")}
        </p>
      </div>
    </section>
  );
}
