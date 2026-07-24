import { useRef } from "react";

export default function Hero() {
  const stackRef = useRef(null);

  function tiltTo(clientX, clientY, rect) {
    const el = stackRef.current;
    if (!el) return;
    const x = (clientX - rect.left) / rect.width - 0.5;
    const y = (clientY - rect.top) / rect.height - 0.5;
    el.classList.add("interacting");
    el.style.transform = `rotateY(${x * 22}deg) rotateX(${-y * 22}deg)`;
  }

  function resetTilt() {
    const el = stackRef.current;
    if (!el) return;
    el.style.transform = "";
    el.classList.remove("interacting");
  }

  function handleMouseMove(e) {
    tiltTo(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect());
  }

  function handleTouchMove(e) {
    const touch = e.touches[0];
    if (!touch) return;
    tiltTo(touch.clientX, touch.clientY, e.currentTarget.getBoundingClientRect());
  }

  return (
    <section className="hero" id="top">
      <div className="container">
      <div className="hero-grid">
        <div>
          <p className="eyebrow">Full-Stack Developer · B.Tech IT</p>
          <h1 className="hero-name">
            Afreen <span className="accent">Naz A</span>
          </h1>
          <p className="hero-role">// building across the stack, one layer at a time</p>
          <p className="hero-tagline">
            Third-year IT student who enjoys turning ideas into working products —
            from pixel-perfect interfaces to the APIs and databases running quietly
            underneath. Currently exploring role-based systems, clean UI, and
            practical full-stack architecture.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#projects">
              View Projects
            </a>
            <a className="btn btn-ghost" href="#contact">
              Get in Touch
            </a>
            <a className="btn btn-outline" href="/resume.pdf" download="Afreen_Naz_A_Resume.pdf">
              ↓ Download Resume
            </a>
          </div>
        </div>

        <div
          className="stack-wrap"
          onMouseMove={handleMouseMove}
          onMouseLeave={resetTilt}
          onTouchMove={handleTouchMove}
          onTouchEnd={resetTilt}
        >
          <div className="stack" ref={stackRef}>
            <div className="stack-layer layer-1 glass">
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="#5c4fd6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="8 6 2 12 8 18"></polyline>
                <polyline points="16 6 22 12 16 18"></polyline>
              </svg>
              <div>
                <span className="tag">Frontend</span>
                <span className="val">React · HTML · CSS · JS</span>
              </div>
            </div>
            <div className="stack-layer layer-2 glass">
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="#c14e83" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="6" rx="1.5"></rect>
                <rect x="2" y="14" width="20" height="6" rx="1.5"></rect>
                <circle cx="6" cy="7" r="0.8" fill="#c14e83"></circle>
                <circle cx="6" cy="17" r="0.8" fill="#c14e83"></circle>
              </svg>
              <div>
                <span className="tag">Backend</span>
                <span className="val">Node.js · Express</span>
              </div>
            </div>
            <div className="stack-layer layer-3 glass">
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="#1f9b7d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <ellipse cx="12" cy="5" rx="8" ry="3"></ellipse>
                <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"></path>
                <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"></path>
              </svg>
              <div>
                <span className="tag">Database</span>
                <span className="val">PostgreSQL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
