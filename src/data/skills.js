import {
  FaPython,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaFigma,
} from "react-icons/fa";
import { SiFlask, SiFlutter, SiDjango, SiJavascript, SiMysql } from "react-icons/si";

/*
  NOTE: "level" is a self-rating used only for the progress bar.
  Edit these numbers to match your real comfort level.
*/
export const skills = [
  { name: "Python", Icon: FaPython, color: "#5ea0e0", level: 85 },
  { name: "Flask", Icon: SiFlask, color: "#e5e7eb", level: 80 },
  { name: "Django", Icon: SiDjango, color: "#44b78b", level: 75 },
  { name: "JavaScript", Icon: SiJavascript, color: "#f7df1e", level: 70 },
  { name: "HTML5", Icon: FaHtml5, color: "#e34f26", level: 90 },
  { name: "CSS3", Icon: FaCss3Alt, color: "#4d8dff", level: 85 },
  { name: "Bootstrap", Icon: FaBootstrap, color: "#9b7bf2", level: 80 },
  { name: "Flutter", Icon: SiFlutter, color: "#02569B", level: 50 },
  { name: "MySQL", Icon: SiMysql, color: "#4aa3c9", level: 75 },
  { name: "Git", Icon: FaGitAlt, color: "#f05032", level: 75 },
  { name: "GitHub", Icon: FaGithub, color: "#e5e7eb", level: 80 },
  { name: "Figma", Icon: FaFigma, color: "#a259ff", level: 65 },
];

export const heroTech = skills.filter((s) =>
  ["Python", "Flask", "Django", "JavaScript", "MySQL", "Git", "Flutter"].includes(s.name)
);

export const extraTools = ["Blender", "VS Code"];
