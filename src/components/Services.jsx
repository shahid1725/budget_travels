import { waLink } from '../contact.js';
import { PlaneIcon, BusIcon, TrainIcon, HotelIcon, PalmIcon, PassportIcon, ArrowIcon } from './Icons.jsx';

const services = [
  { icon: PlaneIcon, title: 'Flight Tickets', img: '/images/svc-flight.jpg', text: 'Domestic and international flights at the best available fares, one way or return.', msg: 'Hi! I want to book a flight ticket.' },
  { icon: BusIcon, title: 'Bus Tickets', img: '/images/svc-bus.jpg', text: 'Sleeper, AC and seater buses on routes across Kerala and the rest of India.', msg: 'Hi! I want to book a bus ticket.' },
  { icon: TrainIcon, title: 'Train Tickets', img: '/images/svc-train.jpg', text: 'Train reservations made easy, with help on routes, classes and timings.', msg: 'Hi! I want to book a train ticket.' },
  { icon: HotelIcon, title: 'Hotel Booking', img: '/images/svc-hotel.jpg', text: 'Comfortable stays to suit your budget, from budget rooms to premium resorts.', msg: 'Hi! I want to book a hotel.' },
  { icon: PalmIcon, title: 'Tour & Holiday Packages', img: '/images/svc-holiday.jpg', text: 'Planned holidays for families, couples and groups, with stay and travel included.', msg: 'Hi! I am interested in a tour / holiday package.' },
  { icon: PassportIcon, title: 'Visa Assistance', img: '/images/svc-visa.jpg', text: 'Help with documents and applications for tourist and visit visas.', msg: 'Hi! I need visa assistance.' },
];

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section__head reveal">
          <span className="eyebrow">What we do</span>
          <h2>Everything for your trip, in one place</h2>
          <p>Travel booking and online services under one roof. Message us and we handle the rest.</p>
        </div>

        <div className="services__grid">
          {services.map(({ icon: Icon, title, img, text, msg }, i) => (
            <article className="card reveal" style={{ transitionDelay: `${i * 80}ms` }} key={title}>
              <div className="card__media">
                <img src={img} alt={title} loading="lazy" />
              </div>
              <div className="card__body">
                <div className="card__icon"><Icon width={28} height={28} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
                <a href={waLink(msg)} target="_blank" rel="noreferrer" className="card__link">
                  Enquire now <ArrowIcon width={16} height={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
