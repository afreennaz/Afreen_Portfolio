export default function Navbar() {
  const links = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Experience", "#experience"],
    ["Contact", "#contact"],
  ];

  return (
    <nav className="nav" aria-label="Primary">
      <span className="brand">AN</span>
      {links.map(([label, href]) => (
        <a key={href} href={href}>
          {label}
        </a>
      ))}
      <a href="/resume.pdf" download="Afreen_Naz_A_Resume.pdf">
        Resume ↓
      </a>
    </nav>
  );
}
