import Logo from './Logo.jsx';
import { useEffect, useState } from 'react';
import { waLink } from '../contact.js';
import { WhatsAppIcon, MenuIcon, CloseIcon } from './Icons.jsx';

const links = [
  ['Services', '#services'],
  ['Packages', '#packages'],
  ['Why Us', '#why'],
  ['Book Now', '#book'],
  ['Contact', '#contact'],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock page scroll and allow Esc to close while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <div className="container nav__inner">
        <a href="#top" className="nav__brand" aria-label="Budget Travels home">
          <Logo />
        </a>

        <div className={`nav__overlay ${open ? 'is-open' : ''}`} onClick={() => setOpen(false)} />

        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="btn btn--wa nav__cta" href={waLink()} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
            <WhatsAppIcon width={18} height={18} /> WhatsApp
          </a>
        </nav>

        <button className="nav__toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
    </header>
  );
}
