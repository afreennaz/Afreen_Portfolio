const groups = [
  {
    label: "Languages",
    items: ["Python", "Java", "JavaScript", "HTML5", "CSS3"],
  },
  {
    label: "Frameworks & Libraries",
    items: ["React.js", "Node.js", "Express.js", "Django", "Bootstrap", "Tailwind CSS"],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "MongoDB", "SQL"],
  },
  {
    label: "Tools & Practices",
    items: ["Git", "Netlify", "API Integration", "UI/UX Design", "Responsive Design", "Basic DSA"],
  },
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <p className="eyebrow reveal">Skills</p>
        <h2 className="reveal">What I build with</h2>

        {groups.map((g) => (
          <div className="skill-group reveal" key={g.label}>
            <h3>{g.label}</h3>
            <div className="chip-row">
              {g.items.map((item) => (
                <span className="chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
