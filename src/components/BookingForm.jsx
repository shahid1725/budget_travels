import { useState } from 'react';
import { waLink, mailLink } from '../contact.js';
import { WhatsAppIcon, MailIcon } from './Icons.jsx';

const SERVICES = ['Flight Ticket', 'Bus Ticket', 'Train Ticket', 'Hotel Booking', 'Tour / Holiday Package', 'Visa Assistance'];

export default function BookingForm() {
  const [f, setF] = useState({ service: SERVICES[0], name: '', from: '', to: '', date: '', travellers: '1', notes: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const message = () =>
    [
      'Hi Budget Travels! Booking enquiry:',
      `• Service: ${f.service}`,
      f.name && `• Name: ${f.name}`,
      f.from && `• From: ${f.from}`,
      f.to && `• To / Destination: ${f.to}`,
      f.date && `• Date: ${f.date}`,
      `• Travellers: ${f.travellers}`,
      f.notes && `• Notes: ${f.notes}`,
    ]
      .filter(Boolean)
      .join('\n');

  const submit = (e) => {
    e.preventDefault();
    window.open(waLink(message()), '_blank', 'noopener');
  };

  return (
    <section className="section book" id="book">
      <div className="container book__inner">
        <div className="book__intro reveal">
          <span className="eyebrow eyebrow--light">Quick Enquiry</span>
          <h2>Plan your trip in 30 seconds</h2>
          <p>Fill in the details and send them to us on WhatsApp in one tap. We reply with the best options.</p>
          <div className="book__ticket" aria-hidden="true">
            <div>
              <small>FROM</small>
              <strong>{(f.from || 'COK').slice(0, 3).toUpperCase()}</strong>
            </div>
            <div className="book__ticket-mid">
              <span className="book__ticket-plane">✈</span>
            </div>
            <div>
              <small>TO</small>
              <strong>{(f.to || 'DXB').slice(0, 3).toUpperCase()}</strong>
            </div>
          </div>
        </div>

        <form className="form reveal" onSubmit={submit}>
          <label className="form__full">
            Service
            <select value={f.service} onChange={set('service')}>
              {SERVICES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label className="form__full">
            Your name
            <input value={f.name} onChange={set('name')} placeholder="Full name" required />
          </label>
          <label>
            From
            <input value={f.from} onChange={set('from')} placeholder="e.g. Kochi" />
          </label>
          <label>
            To / Destination
            <input value={f.to} onChange={set('to')} placeholder="e.g. Dubai" />
          </label>
          <label>
            Travel date
            <input type="date" value={f.date} onChange={set('date')} />
          </label>
          <label>
            Travellers
            <input type="number" min="1" value={f.travellers} onChange={set('travellers')} />
          </label>
          <label className="form__full">
            Notes
            <textarea rows="3" value={f.notes} onChange={set('notes')} placeholder="Return date, budget, hotel preference…" />
          </label>
          <div className="form__actions form__full">
            <button type="submit" className="btn btn--wa btn--lg">
              <WhatsAppIcon /> Send on WhatsApp
            </button>
            <a className="btn btn--outline btn--lg" href={mailLink(`Booking Enquiry – ${f.service}`, message())}>
              <MailIcon /> Send by Email
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
