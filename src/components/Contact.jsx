import { useEffect, useState } from "react";
import {
  FiPhone,
  FiGithub,
  FiLinkedin,
  FiSend,
  FiCheckCircle,
  FiAlertCircle,
  FiX,
} from "react-icons/fi";
import { profile } from "../data/profile";
import "../styles/contact.css";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

/*
  Sends the form through the EmailJS REST API.
  If you already have working send-code from your old Contact.jsx,
  replace the body of this function with it.
*/

async function sendMessage({ name, email, subject, message }) {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    throw new Error("NOT_CONFIGURED");
  }

  const res = await fetch(
    "https://api.emailjs.com/api/v1.0/email/send",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        service_id: SERVICE_ID,
        template_id: TEMPLATE_ID,
        user_id: PUBLIC_KEY,
        template_params: {
          from_name: name,
          from_email: email,
          subject: subject,
          message: message,
          time: new Date().toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "Asia/Kolkata",
          }),
        },
      }),
    }
  );

  const responseText = await res.text();

  if (!res.ok) {
    console.error("EmailJS Error:", {
      status: res.status,
      response: responseText,
    });

    throw new Error(responseText || "SEND_FAILED");
  }

  console.log("EmailJS Success:", responseText);
}


const initial = { name: "", email: "", subject: "", message: "" };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Enter a valid email address.";
  if (v.subject.trim().length < 3) e.subject = "Add a subject.";
  if (v.message.trim().length < 10) e.message = "Write at least 10 characters.";
  return e;
}

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(t);
  }, [toast]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length) return;

    setSending(true);
    try {
      await sendMessage(form);
      setForm(initial);
      setToast({ type: "success", title: "Message sent", msg: "Thanks for reaching out. I will reply soon." });
    } catch (err) {
      setToast({
        type: "error",
        title: "Message not sent",
        msg:
          err.message === "NOT_CONFIGURED"
            ? "The contact form is not set up yet. Reach me on LinkedIn or by phone."
            : "Something went wrong. Try again, or reach me on LinkedIn.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-info">
          <span className="eyebrow">Let’s work together</span>
          <h2 id="contact-title" className="section-title left">
            Have a project in mind?
          </h2>
          <p className="contact-lead">
            I’m open to internships, freelance work and full-time opportunities
            related to Full Stack Development.
          </p>

          <div className="open-card">
            <span className="pulse" aria-hidden="true" />
            <div>
              <strong>Open to opportunities</strong>
              <span>Python · Flask · Django · Full Stack</span>
            </div>
          </div>

          <ul className="contact-list">
            <li>
              <a href={profile.phoneHref}>
                <span className="icon-box" aria-hidden="true"><FiPhone /></span>
                <span><b>Phone</b>{profile.phone}</span>
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <span className="icon-box" aria-hidden="true"><FiGithub /></span>
                <span><b>GitHub</b>{profile.githubHandle}</span>
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <span className="icon-box" aria-hidden="true"><FiLinkedin /></span>
                <span><b>LinkedIn</b>{profile.linkedinHandle}</span>
              </a>
            </li>
          </ul>
        </div>

        <form className="contact-form" onSubmit={onSubmit} noValidate>
          <div className="field">
            <label htmlFor="cf-name">Your name</label>
            <input id="cf-name" name="name" type="text" autoComplete="name" placeholder="Your name" value={form.name} onChange={onChange} aria-invalid={!!errors.name} />
            {errors.name && <span className="err">{errors.name}</span>}
          </div>
          <div className="field">
            <label htmlFor="cf-email">Your email</label>
            <input id="cf-email" name="email" type="email" autoComplete="email" placeholder="Your email" value={form.email} onChange={onChange} aria-invalid={!!errors.email} />
            {errors.email && <span className="err">{errors.email}</span>}
          </div>
          <div className="field">
            <label htmlFor="cf-subject">Subject</label>
            <input id="cf-subject" name="subject" type="text" placeholder="Subject" value={form.subject} onChange={onChange} aria-invalid={!!errors.subject} />
            {errors.subject && <span className="err">{errors.subject}</span>}
          </div>
          <div className="field">
            <label htmlFor="cf-message">Your message</label>
            <textarea id="cf-message" name="message" rows="5" placeholder="Your message" value={form.message} onChange={onChange} aria-invalid={!!errors.message} />
            {errors.message && <span className="err">{errors.message}</span>}
          </div>
          <button type="submit" className="btn btn-primary" disabled={sending}>
            {sending ? (<><span className="spinner" aria-hidden="true" /> Sending...</>) : (<>Send message <FiSend aria-hidden="true" /></>)}
          </button>
        </form>
      </div>

      {toast && (
        <div className={`toast ${toast.type}`} role="status" aria-live="polite">
          <span className="toast-icon" aria-hidden="true">
            {toast.type === "success" ? <FiCheckCircle /> : <FiAlertCircle />}
          </span>
          <div>
            <p className="toast-title">{toast.title}</p>
            <p className="toast-msg">{toast.msg}</p>
          </div>
          <button type="button" className="toast-close" onClick={() => setToast(null)} aria-label="Dismiss notification">
            <FiX />
          </button>
        </div>
      )}
    </section>
  );
}
