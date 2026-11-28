import evImg from "../assets/images/electric_vc.jpg";
import jobImg from "../assets/images/joboffer.png";
import kovaiImg from "../assets/images/kovaiworks.jpg";

/*
  TODO: replace each `github` with the exact repository URL and each `demo`
  with the live demo URL (copy them from your old Projects.jsx).
  If `demo` is an empty string, the Demo button is hidden automatically.
*/
export const projects = [
  {
    id: "ev-charging",
    title: "Electric Vehicle (EV) Charging Station Management System",
    description:
      "A smart, centralized digital platform for managing and accessing EV charging stations, built to solve real-time monitoring, slot allocation, and booking inefficiencies in traditional charging systems.",
    image: evImg,
    alt: "EV Charging Station Management System project preview",
    tags: ["Python", "Flask", "PostgreSQL", "Cloudinary", "Google Maps API", "Vercel"],
    demo: "https://electric-vc-app.vercel.app",
  },
  {
    id: "fake-job-detector",
    title: "Fake Job & Scholarship Detector",
    description:
      "Flask web app that detects fake job and scholarship offers in real time using an adaptive multi-model ML pipeline with TF-IDF vectorization. Integrates Google Gemini LLM to generate AI-powered explanations and surface critical red flags for flagged results.",
    image: jobImg,
    alt: "Fake Job and Scholarship Detector project preview",
    tags: ["Python", "Flask", "TF-IDF", "Gemini LLM", "scikit-learn"],
    github: "https://github.com/rkvm9908/Python_projects/tree/9e49ad831ce7cc55b5b201b33e33b5b49d888d96/Fake%20Scholarship%20or%20Job%20Offer%20Detection",
    demo: "",
  },
  {
    id: "kovaiworks",
    title: "KovaiWorks: Real-time Hyperlocal Gig Platform",
    description:
      "A real-time hyperlocal gig platform connecting Coimbatore-based industries, factories, and event organisers with daily wage workers. Features OTP authentication, bilingual support, live worker tracking, job requests, real-time chat, and simulated UPI payments.",
    image: kovaiImg,
    alt: "KovaiWorks gig platform project preview",
    tags: ["Flutter", "Firebase", "Flutter Maps", "Dart", "REST API", "Cloud Firestore", "geolocator"],
    demo: "https://kovaiworks.web.app",
  },
];
