const PARTICLES = [
  { left: "4%", size: 10, color: "var(--primary)", duration: 16, delay: 0, drift: "20px" },
  { left: "12%", size: 6, color: "var(--mint)", duration: 12, delay: 2, drift: "-15px" },
  { left: "20%", size: 8, color: "var(--pink)", duration: 18, delay: 5, drift: "30px" },
  { left: "30%", size: 5, color: "var(--primary)", duration: 14, delay: 1, drift: "-10px" },
  { left: "40%", size: 9, color: "var(--mint)", duration: 20, delay: 7, drift: "25px" },
  { left: "50%", size: 6, color: "var(--pink)", duration: 15, delay: 3, drift: "-20px" },
  { left: "60%", size: 11, color: "var(--primary)", duration: 19, delay: 6, drift: "15px" },
  { left: "70%", size: 7, color: "var(--mint)", duration: 13, delay: 0.5, drift: "-25px" },
  { left: "78%", size: 8, color: "var(--pink)", duration: 17, delay: 4, drift: "20px" },
  { left: "86%", size: 5, color: "var(--primary)", duration: 11, delay: 8, drift: "-15px" },
  { left: "92%", size: 9, color: "var(--mint)", duration: 21, delay: 2.5, drift: "10px" },
  { left: "96%", size: 6, color: "var(--pink)", duration: 14, delay: 5.5, drift: "-20px" },
];

export default function FallingParticles() {
  return (
    <div className="falling" aria-hidden="true">
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            background: p.color,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            "--drift": p.drift,
          }}
        />
      ))}
    </div>
  );
}
