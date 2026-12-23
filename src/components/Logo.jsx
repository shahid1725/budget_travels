// Budget Travels logo redrawn as SVG with a transparent background, so it blends into any backdrop.
export default function Logo({ className = '', height = 56 }) {
  return (
    <svg
      className={`logo ${className}`}
      viewBox="0 0 200 118"
      height={height}
      role="img"
      aria-label="Budget Travels & Online Services"
    >
      {/* swoosh + arrow over "dget" */}
      <path d="M92 22 Q 118 36 150 12" fill="none" stroke="#9cc3ff" strokeWidth="5" strokeLinecap="round" />
      <path d="M140 6 L156 8 L150 22 Z" fill="#9cc3ff" />
      <text x="100" y="62" textAnchor="middle" className="logo__word">Budget</text>
      <text x="100" y="98" textAnchor="middle" className="logo__word">Travels</text>
      <text x="100" y="115" textAnchor="middle" className="logo__sub">&amp; Online Services</text>
    </svg>
  );
}
