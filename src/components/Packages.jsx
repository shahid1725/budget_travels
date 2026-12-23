import { waLink } from '../contact.js';
import { ArrowIcon } from './Icons.jsx';

// Package types to enquire about; exact prices are given over WhatsApp.
const packages = [
  { title: 'Kerala Getaways', tag: 'Domestic', desc: 'Munnar, Alleppey houseboats, Wayanad and Varkala. Unwind in God’s Own Country.', img: '/images/kerala.jpg', place: 'Alleppey Backwaters' },
  { title: 'North India Tours', tag: 'Domestic', desc: 'Kashmir, Manali, Delhi, Agra and Jaipur, the classic north India circuit.', img: '/images/north-india.jpg', place: 'Taj Mahal, Agra' },
  { title: 'Gulf & Middle East', tag: 'International', desc: 'Dubai, Qatar, Oman and Saudi. Flights, visit visas and stays.', img: '/images/gulf.jpg', place: 'Dubai, UAE' },
  { title: 'South-East Asia', tag: 'International', desc: 'Thailand, Malaysia, Singapore and Bali, with beaches and city lights.', img: '/images/south-east-asia.jpg', place: 'Krabi, Thailand' },
];

export default function Packages() {
  return (
    <section className="section packages" id="packages">
      <div className="container">
        <div className="section__head reveal">
          <span className="eyebrow">Tour &amp; Holiday Packages</span>
          <h2>Pick a place and we plan the trip</h2>
          <p>Custom packages with flights, hotels, transfers and sightseeing, planned around your budget.</p>
        </div>
        <div className="packages__grid">
          {packages.map((p, i) => (
            <a
              key={p.title}
              className="pkg reveal"
              style={{ transitionDelay: `${i * 90}ms` }}
              href={waLink(`Hi! I'm interested in the "${p.title}" package. Please share details.`)}
              target="_blank"
              rel="noreferrer"
            >
              <div className="pkg__art">
                <img src={p.img} alt={p.place} loading="lazy" />
                <span className="pkg__tag">{p.tag}</span>
                <span className="pkg__place">📍 {p.place}</span>
              </div>
              <div className="pkg__body">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <span className="card__link">Get a quote <ArrowIcon width={16} height={16} /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
