import { waLink, mailLink, INSTAGRAM, INSTA_HANDLE, EMAIL, PHONE_DISPLAY } from '../contact.js';
import { WhatsAppIcon, MailIcon, InstagramIcon } from './Icons.jsx';

const items = [
  { icon: WhatsAppIcon, label: 'WhatsApp', value: PHONE_DISPLAY, href: waLink(), cls: 'contact__card--wa' },
  { icon: MailIcon, label: 'Email', value: EMAIL, href: mailLink(), cls: 'contact__card--mail' },
  { icon: InstagramIcon, label: 'Instagram', value: INSTA_HANDLE, href: INSTAGRAM, cls: 'contact__card--ig' },
];

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="section__head reveal">
          <span className="eyebrow">Get in touch</span>
          <h2>DM or WhatsApp us to book</h2>
          <p>We’re a message away. Choose whichever is easiest for you.</p>
        </div>
        <div className="contact__grid">
          {items.map(({ icon: Icon, label, value, href, cls }, i) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel="noreferrer"
              className={`contact__card ${cls} reveal`}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <span className="contact__icon"><Icon width={28} height={28} /></span>
              <span className="contact__label">{label}</span>
              <span className="contact__value">{value}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
