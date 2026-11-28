import { FiBookOpen, FiCpu, FiLayers, FiTarget, FiDownload } from "react-icons/fi";
import { profile } from "../data/profile";
import resume from "../assets/resume/MATHUPRASANTH_R_K_RESUME.pdf";
import "../styles/about.css";

const highlights = [
  { Icon: FiBookOpen, title: "Education", main: "M.Sc Information Technology", sub: "Government Arts College, Coimbatore" },
  { Icon: FiCpu, title: "Experience", main: "Python & Machine Learning", sub: "Academic projects & hands-on projects" },
  { Icon: FiLayers, title: "Projects", main: "Full Stack Web Applications", sub: "Flask & Django projects" },
  { Icon: FiTarget, title: "Career Goal", main: "Become a Professional Developer", sub: "Software Engineer" },
];

export default function About() {
  return (
    <section id="about" className="section section-alt" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-copy">
          <span className="eyebrow">About me</span>
          <h2 id="about-title" className="section-title left">
            Python Developer & IT Postgraduate
          </h2>
          <p>
            I am {profile.name}, a passionate Python Developer currently pursuing
            M.Sc Information Technology. I enjoy building modern, responsive and
            user-friendly web applications.
          </p>
          <p>
            I have experience working with Flask, Django, SQLite, JavaScript and
            Bootstrap. My goal is to become a professional Full Stack Developer and
            contribute to real-world software projects.
          </p>
          <p>
            I am continuously learning new technologies and improving my
            problem-solving and development skills.
          </p>
          <a href={resume} download={profile.resumeFileName} className="btn btn-outline">
            Download Resume <FiDownload aria-hidden="true" />
          </a>
        </div>

        <ul className="about-cards">
          {highlights.map(({ Icon, title, main, sub }) => (
            <li className="about-card" key={title}>
              <span className="icon-box" aria-hidden="true">
                <Icon />
              </span>
              <h3>{title}</h3>
              <p className="main">{main}</p>
              <p className="sub">{sub}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
