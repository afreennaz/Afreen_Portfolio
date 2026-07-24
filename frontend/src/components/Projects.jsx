const projects = [
  {
    tag: "MERN Stack",
    title: "Payroll Management System",
    desc: "A role-based access control (RBAC) system for managing payroll, with distinct permissions for Admin, HR, and Employee roles. Built with secure authentication and protected routes end to end.",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT Auth"],
  },
  {
    tag: "API Integration",
    title: "Weather Dashboard",
    desc: "A responsive weather lookup app that pulls live forecast data from a public weather API and presents it through a clean, glanceable interface with location search.",
    stack: ["JavaScript", "REST API", "HTML/CSS", "Async/Await"],
  },
  {
    tag: "Offline-First",
    title: "Expenditure Manager",
    desc: "An offline-capable expense tracking app built for a college app-development lab, letting users log, categorize, and review spending without depending on an external backend.",
    stack: ["React Native", "JavaScript", "Local Storage"],
  },
];

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <p className="eyebrow reveal">Projects</p>
        <h2 className="reveal">Things I've built</h2>

        <div className="project-grid">
          {projects.map((p) => (
            <div className="project-card glass reveal" key={p.title}>
              <div className="p-eyebrow">{p.tag}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="stack-tags">
                {p.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
