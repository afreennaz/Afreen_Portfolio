const experience = [
  {
    org: "SNESTRON SYSTEM",
    role: "Web Development Intern",
    points: [
      "Designed and developed responsive web pages using HTML, CSS, and JavaScript.",
      "Improved UI/UX and optimized website performance.",
    ],
  },
  {
    org: "DELOITTE",
    role: "Virtual Internship — Data Analytics, Cyber Security & Technology",
    points: ["Completed Deloitte's job-simulation program across data analytics, cyber security, and technology tracks."],
  },
  {
    org: "IBM",
    role: "Naan Mudhalvan Program",
    points: ["Completed IBM's internship track under the Naan Mudhalvan initiative."],
  },
];

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <p className="eyebrow reveal">Experience</p>
        <h2 className="reveal">Internships</h2>

        <div className="timeline">
          {experience.map((e) => (
            <div className="timeline-item glass reveal" key={e.org}>
              <div className="org">{e.org}</div>
              <div>
                <h3>{e.role}</h3>
                <ul>
                  {e.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
