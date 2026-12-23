// An animated travel scene: a plane in the sky, a train on the track and a bus on the road.
export default function JourneyStrip() {
  return (
    <section className="journey" aria-hidden="true">
      <div className="journey__sun" />
      <div className="journey__sky">
        <svg className="journey__plane" viewBox="0 0 120 50">
          <path d="M5 28 L95 22 Q115 22 115 27 Q115 32 95 32 L5 30 Z" fill="#fff" />
          <path d="M45 26 L70 4 L80 4 L65 26 Z" fill="#dfe6ff" />
          <path d="M45 30 L70 48 L80 48 L65 30 Z" fill="#c9d3ff" />
          <path d="M8 27 L2 12 L12 12 L22 26 Z" fill="#ffb547" />
          {[60, 70, 80, 90].map((x) => <circle key={x} cx={x} cy="26" r="1.6" fill="#4766b5" />)}
        </svg>
        <div className="journey__trail" />
      </div>

      <div className="journey__city">
        {[60, 100, 75, 130, 90, 55, 115, 80, 140, 70, 100, 60, 120, 85, 65, 110].map((h, i) => (
          <span key={i} style={{ height: h }} />
        ))}
      </div>

      <div className="journey__track">
        <svg className="journey__train" viewBox="0 0 360 60">
          <path d="M10 10 h70 q30 0 40 25 v15 h-110 z" fill="#ffb547" />
          {[130, 250].map((x) => (
            <rect key={x} x={x} y="10" width="105" height="40" rx="6" fill="#ffffff" />
          ))}
          <rect x="20" y="18" width="20" height="12" rx="2" fill="#1e2d6e" />
          <rect x="48" y="18" width="20" height="12" rx="2" fill="#1e2d6e" />
          {[140, 165, 190, 215, 260, 285, 310, 335].map((x) => (
            <rect key={x} x={x} y="18" width="16" height="12" rx="2" fill="#4766b5" />
          ))}
          <rect x="10" y="38" width="345" height="4" fill="#4766b5" opacity=".5" />
          {[30, 90, 150, 215, 270, 335].map((x) => <circle key={x} cx={x} cy="53" r="6" fill="#1e2d6e" />)}
        </svg>
      </div>

      <div className="journey__road">
        <div className="journey__lines" />
        <svg className="journey__bus" viewBox="0 0 200 80">
          <rect x="5" y="10" width="185" height="55" rx="12" fill="#ffffff" />
          <rect x="5" y="44" width="185" height="8" fill="#ffb547" />
          {[20, 55, 90, 125].map((x) => <rect key={x} x={x} y="18" width="28" height="20" rx="3" fill="#4766b5" />)}
          <rect x="160" y="18" width="24" height="32" rx="3" fill="#9fb4ff" />
          <text x="80" y="62" fontSize="9" fontWeight="700" fill="#1e2d6e" fontFamily="Poppins, sans-serif">BUDGET TRAVELS</text>
          <circle className="wheel" cx="45" cy="66" r="10" fill="#1e2d6e" />
          <circle className="wheel" cx="155" cy="66" r="10" fill="#1e2d6e" />
          <circle cx="45" cy="66" r="4" fill="#cfd8ff" />
          <circle cx="155" cy="66" r="4" fill="#cfd8ff" />
        </svg>
      </div>
    </section>
  );
}
