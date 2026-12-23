import { waLink } from '../contact.js';
import { WhatsAppIcon, ArrowIcon, PlaneIcon, BusIcon, TrainIcon, HotelIcon } from './Icons.jsx';

const Cloud = ({ className }) => (
  <svg className={`cloud ${className}`} viewBox="0 0 200 80" aria-hidden="true">
    <path d="M40 70h120a30 30 0 0 0 0-60 40 40 0 0 0-74-6A30 30 0 0 0 40 70z" fill="currentColor" />
  </svg>
);

// A plane that follows a dashed flight route across the hero.
const FlightPath = () => (
  <svg className="flightpath" viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path
      id="route"
      d="M-60 560 C 220 420, 360 620, 560 470 S 900 160, 1100 260 S 1380 120, 1520 60"
      fill="none"
      stroke="rgba(255,255,255,.45)"
      strokeWidth="2.5"
      strokeDasharray="10 12"
      className="flightpath__dash"
    />
    <g>
      <g transform="translate(-22 -22)">
        <path
          d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"
          fill="#fff"
          transform="scale(1.9) rotate(45 12 12)"
        />
      </g>
      <animateMotion dur="14s" repeatCount="indefinite" rotate="auto">
        <mpath href="#route" />
      </animateMotion>
    </g>
  </svg>
);

const Globe = () => (
  <div className="globe-wrap" aria-hidden="true">
    <div className="globe">
      <svg viewBox="0 0 300 300">
        <defs>
          <clipPath id="globeClip"><circle cx="150" cy="150" r="130" /></clipPath>
          <radialGradient id="globeGrad" cx="35%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#7fa2ff" />
            <stop offset="60%" stopColor="#3f5cb8" />
            <stop offset="100%" stopColor="#1e2d6e" />
          </radialGradient>
        </defs>
        <circle cx="150" cy="150" r="130" fill="url(#globeGrad)" />
        <g clipPath="url(#globeClip)">
          {/* continents scroll horizontally to fake rotation; drawn twice for a seamless loop */}
          <g className="globe__land" fill="#9fe3c6" opacity=".85">
            {[0, 400].map((x) => (
              <g key={x} transform={`translate(${x} 0)`}>
                <path d="M40 90c20-20 60-25 80-10s10 40-10 50-20 30-40 25-45-35-30-65z" />
                <path d="M150 60c25-10 60 0 70 20s-15 25-30 22-50-25-40-42z" />
                <path d="M200 140c20-5 50 10 55 35s-20 60-40 60-30-30-25-55 10-40 10-40z" />
                <path d="M80 190c15-5 35 5 35 25s-15 35-30 30-20-50-5-55z" />
                <path d="M310 100c20-10 50-5 60 15s-10 40-35 35-40-40-25-50z" />
                <path d="M290 200c15 0 30 15 25 30s-25 20-35 10 0-40 10-40z" />
              </g>
            ))}
          </g>
          {[60, 100, 150, 200, 240].map((y) => (
            <ellipse key={y} cx="150" cy={y} rx="130" ry="8" fill="none" stroke="rgba(255,255,255,.18)" />
          ))}
          <ellipse cx="150" cy="150" rx="60" ry="130" fill="none" stroke="rgba(255,255,255,.18)" />
          <ellipse cx="150" cy="150" rx="110" ry="130" fill="none" stroke="rgba(255,255,255,.12)" />
        </g>
        <circle cx="150" cy="150" r="130" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="2" />
        {/* location pins */}
        <g className="pin pin--1"><circle cx="105" cy="105" r="5" fill="#ffb547" /></g>
        <g className="pin pin--2"><circle cx="215" cy="170" r="5" fill="#ffb547" /></g>
        <g className="pin pin--3"><circle cx="120" cy="215" r="5" fill="#ffb547" /></g>
      </svg>
    </div>
    <div className="orbit">
      <span className="orbit__plane"><PlaneIcon width={30} height={30} /></span>
    </div>
    <div className="orbit orbit--2">
      <span className="orbit__plane orbit__plane--small"><PlaneIcon width={20} height={20} /></span>
    </div>

    <div className="chip chip--1"><PlaneIcon width={18} height={18} /> Flights</div>
    <div className="chip chip--2"><BusIcon width={18} height={18} /> Bus</div>
    <div className="chip chip--3"><TrainIcon width={18} height={18} /> Train</div>
    <div className="chip chip--4"><HotelIcon width={18} height={18} /> Hotels</div>
  </div>
);

export default function Hero() {
  return (
    <section className="hero" id="top">
      <Cloud className="cloud--1" />
      <Cloud className="cloud--2" />
      <Cloud className="cloud--3" />
      <Cloud className="cloud--4" />
      <FlightPath />

      <div className="container hero__inner">
        <div className="hero__text">
          <span className="badge">✈ Fly More, Spend Less</span>
          <h1>
            Your Next Journey <br />
            <span className="hl">Starts Here</span>
          </h1>
          <p className="hero__ml" lang="ml">Affordable flight tickets ഇനി നിങ്ങളുടെ വിരൽത്തുമ്പിൽ!</p>
          <p className="hero__sub">
            Flight, bus &amp; train tickets, hotel bookings, tour &amp; holiday packages and visa assistance.
            Book in minutes on WhatsApp at the best fares we can find.
          </p>
          <div className="hero__actions">
            <a className="btn btn--wa btn--lg" href={waLink()} target="_blank" rel="noreferrer">
              <WhatsAppIcon /> Book on WhatsApp
            </a>
            <a className="btn btn--ghost btn--lg" href="#services">
              Explore Services <ArrowIcon width={18} height={18} />
            </a>
          </div>
          <ul className="hero__stats">
            <li><strong>Domestic</strong><span>&amp; International</span></li>
            <li><strong>Best</strong><span>Available Fares</span></li>
            <li><strong>Quick</strong><span>WhatsApp Support</span></li>
          </ul>
        </div>
        <Globe />
      </div>

      <svg className="hero__wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 60c240 50 480 50 720 20s480-60 720-10v50H0z" fill="#f5f7ff" />
      </svg>
    </section>
  );
}
