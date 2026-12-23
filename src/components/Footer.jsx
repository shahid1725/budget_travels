import Logo from './Logo.jsx';
import { waLink, mailLink, INSTAGRAM, EMAIL, PHONE_DISPLAY } from '../contact.js';
import { WhatsAppIcon, MailIcon, InstagramIcon } from './Icons.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo height={70} />
          <p>Fly More, Spend Less. Travel booking and online services you can count on.</p>
        </div>
        <div>
          <h4>Services</h4>
          <ul>
            <li>Flight Tickets</li>
            <li>Bus &amp; Train Tickets</li>
            <li>Hotel Booking</li>
            <li>Tour &amp; Holiday Packages</li>
            <li>Visa Assistance</li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li><a href={waLink()} target="_blank" rel="noreferrer">{PHONE_DISPLAY}</a></li>
            <li><a href={mailLink()}>{EMAIL}</a></li>
          </ul>
          <div className="footer__social">
            <a href={waLink()} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsAppIcon width={20} height={20} /></a>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon width={20} height={20} /></a>
            <a href={mailLink()} aria-label="Email"><MailIcon width={20} height={20} /></a>
          </div>
        </div>
      </div>
      <div className="footer__bottom">© {new Date().getFullYear()} Budget Travels &amp; Online Services. All rights reserved.</div>
    </footer>
  );
}
