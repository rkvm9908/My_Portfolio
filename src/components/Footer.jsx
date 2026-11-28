import { FiCode, FiGithub, FiLinkedin, FiPhone } from "react-icons/fi";
import { profile, navLinks } from "../data/profile";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <a href="#home" className="logo" aria-label="Back to top">
            <span className="logo-mark" aria-hidden="true"><FiCode /></span>
            <span>Mathuprasanth <b>RK</b></span>
          </a>
          <p>Python Developer building modern, user-friendly web applications.</p>
        </div>

        <nav aria-label="Footer" className="footer-nav">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`}>{l.label}</a>
          ))}
        </nav>

        <div className="footer-social">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FiGithub /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
          <a href={profile.phoneHref} aria-label="Call"><FiPhone /></a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <p>Built with React & Vite</p>
      </div>
    </footer>
  );
}
