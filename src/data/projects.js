import evImg from "../assets/images/electric_vc.jpg";
import sentinelImg from "../assets/images/sentinel.jpg";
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
    id: "smart-phishing-guard",
    title: "Smart Phishing Guard – AI-Powered Phishing Detection",
    description:
      "Sentinel – Smart Phishing Guard is an AI-powered phishing URL detection system that analyzes website links using Google Gemini AI, identifies potential phishing threats, and provides risk scores with intelligent explanations. Built with React, TypeScript, Python, and Supabase to make browsing safer and smarter.",
    image: sentinelImg,
    alt: "Smart Phishing Guard project preview",
    tags: ["Python", "Flask", "React", "TypeScript", "FastAPI", "Supabase", "TF-IDF", "Gemini AI", "scikit-learn"],
    demo: "https://sentinel-sable-mu.vercel.app",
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
