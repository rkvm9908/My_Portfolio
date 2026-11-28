import { useEffect, useState } from "react";
import { FiCode, FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
import { navLinks } from "../data/profile";
import "../styles/header.css";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
      <div className="container header-inner">
        <a href="#home" className="logo" onClick={close} aria-label="Mathuprasanth R K, home">
          <span className="logo-mark" aria-hidden="true">
            <FiCode />
          </span>
          <span>
            Mathuprasanth <b>RK</b>
          </span>
        </a>

        <nav id="primary-nav" className={`nav${open ? " open" : ""}`} aria-label="Primary">
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={active === l.id ? "active" : ""}
              aria-current={active === l.id ? "true" : undefined}
              onClick={close}
            >
              {l.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary nav-hire" onClick={close}>
            Hire Me <FiArrowUpRight aria-hidden="true" />
          </a>
        </nav>

        <a href="#contact" className="btn btn-primary header-cta">
          Hire Me <FiArrowUpRight aria-hidden="true" />
        </a>

        <button
          className="menu-btn"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  );
}
