import { useState } from "react";

// Set this to your deployed backend URL, e.g. https://your-api.onrender.com
const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: "", text: "" });
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus({ type: "ok", text: "Message sent — thank you! I'll get back to you soon." });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus({ type: "err", text: err.message || "Could not send message. Please try again." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact">
      <div className="container">
        <p className="eyebrow reveal">Contact</p>
        <h2 className="reveal">Let's build something together</h2>

        <div className="contact-grid">
          <div className="contact-links glass reveal">
            <a href="mailto:afreennaz634@gmail.com">✉️ afreennaz634@gmail.com</a>
            <a href="https://github.com/afreennaz" target="_blank" rel="noreferrer">
              💻 github.com/afreennaz
            </a>
            <a
              href="https://linkedin.com/in/afreen-naz-1090aa33a"
              target="_blank"
              rel="noreferrer"
            >
              🔗 linkedin.com/in/afreen-naz-1090aa33a
            </a>
            <a href="tel:+917603841040">📞 +91 76038 41040</a>
            <a href="#top">📍 Chennai, India</a>
          </div>

          <form className="contact-form glass reveal" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? "Sending…" : "Send Message"}
            </button>
            <p
              className={`form-msg ${status.type === "ok" ? "ok" : status.type === "err" ? "err" : ""}`}
              role="status"
            >
              {status.text}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
