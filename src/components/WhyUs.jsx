import { TagIcon, BoltIcon, HeadsetIcon, ShieldIcon } from './Icons.jsx';

const reasons = [
  { icon: TagIcon, title: 'Best Available Fares', text: 'We compare options so you fly more and spend less.' },
  { icon: BoltIcon, title: 'Quick Booking', text: 'Send a message on WhatsApp and get your tickets fast.' },
  { icon: HeadsetIcon, title: 'Personal Support', text: 'A real person helps you before, during and after your trip.' },
  { icon: ShieldIcon, title: 'Trusted & Reliable', text: 'Bookings handled carefully, with clear details for every trip.' },
];

const steps = [
  ['01', 'Message us', 'Tell us where and when on WhatsApp, Instagram or email.'],
  ['02', 'Get options', 'We send you the best fares and packages that fit your budget.'],
  ['03', 'Confirm & travel', 'Pay, get your tickets, and enjoy the journey.'],
];

export default function WhyUs() {
  return (
    <section className="section why" id="why">
      <div className="container">
        <div className="section__head reveal">
          <span className="eyebrow">Why Budget Travels</span>
          <h2>Travel smart, travel budget</h2>
        </div>
        <div className="why__grid">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <div className="why__item reveal" style={{ transitionDelay: `${i * 80}ms` }} key={title}>
              <div className="why__icon"><Icon width={26} height={26} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>

        <div className="steps reveal">
          <svg className="steps__line" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
            <path d="M40 20 Q 270 -10 500 20 T 960 20" fill="none" stroke="#4766b5" strokeWidth="2" strokeDasharray="8 10" className="flightpath__dash" />
          </svg>
          {steps.map(([n, t, d]) => (
            <div className="step" key={n}>
              <span className="step__num">{n}</span>
              <h4>{t}</h4>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
