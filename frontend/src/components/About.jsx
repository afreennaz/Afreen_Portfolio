export default function About() {
  return (
    <section id="about">
      <div className="container">
        <p className="eyebrow reveal">About</p>
        <h2 className="reveal">A student who learns by shipping things</h2>

        <div className="about-grid">
          <div className="reveal">
            <p>
              I'm a third-year B.Tech Information Technology student with a
              strong foundation in full-stack development. I like working
              across the whole pipeline — from responsive, user-friendly
              interfaces built with HTML, CSS and JavaScript, down to the
              logic and data layer that powers them.
            </p>
            <p>
              Most of what I know comes from building: real projects, internships,
              and a habit of picking things apart to understand how they actually
              work. I'm currently focused on strengthening my grasp of
              authentication, role-based access, and clean API design, while
              staying curious about UI/UX and how good design makes software
              easier to trust.
            </p>
          </div>

          <div className="reveal">
            <div className="edu-card glass">
              <div className="school">B.Tech in Information Technology</div>
              <p style={{ margin: "8px 0 0", fontSize: "0.92rem" }}>
                Meenakshi College of Engineering
              </p>
              <div className="meta">2023 – 2027 (Expected) · CGPA 8.5 / 10</div>
            </div>
            <div className="edu-card glass">
              <div className="school">Higher Secondary Certificate (Class XII)</div>
              <p style={{ margin: "8px 0 0", fontSize: "0.92rem" }}>
                Tamil Nadu State Board
              </p>
              <div className="meta">2022 – 2023 · 80%</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
