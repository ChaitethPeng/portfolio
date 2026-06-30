export default function TechBackground() {
  const nodes = [
    { left: "8%", top: "20%" },
    { left: "18%", top: "34%" },
    { left: "30%", top: "18%" },
    { left: "44%", top: "32%" },
    { left: "60%", top: "16%" },
    { left: "74%", top: "30%" },
    { left: "88%", top: "18%" },
    { left: "12%", top: "72%" },
    { left: "28%", top: "62%" },
    { left: "52%", top: "76%" },
    { left: "70%", top: "66%" },
    { left: "90%", top: "74%" },
  ];

  return (
    <div className="tech-bg" aria-hidden="true">
      <div className="tech-orb tech-orb-1" />
      <div className="tech-orb tech-orb-2" />
      <div className="tech-orb tech-orb-3" />

      <div className="tech-grid" />

      <svg className="tech-lines" viewBox="0 0 1200 800" preserveAspectRatio="none">
        <path d="M40 180 L180 280 L360 160 L520 260 L720 140 L900 250 L1140 170" />
        <path d="M80 600 L320 500 L620 620 L860 520 L1160 620" />
        <path d="M180 280 L320 500 L520 260 L620 620 L900 250" />
      </svg>

      {nodes.map((node, i) => (
        <span
          key={i}
          className="tech-node"
          style={{
            left: node.left,
            top: node.top,
            animationDelay: `${i * 0.25}s`,
          }}
        />
      ))}

      <div className="tech-wave" />
    </div>
  );
}