import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import JourneyStrip from './components/JourneyStrip.jsx';
import Packages from './components/Packages.jsx';
import WhyUs from './components/WhyUs.jsx';
import BookingForm from './components/BookingForm.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { WhatsAppIcon } from './components/Icons.jsx';
import { waLink } from './contact.js';
import useReveal from './useReveal.js';

export default function App() {
  useReveal();
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <JourneyStrip />
        <Packages />
        <WhyUs />
        <BookingForm />
        <Contact />
      </main>
      <Footer />
      <a className="fab-wa" href={waLink()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <WhatsAppIcon width={30} height={30} />
      </a>
    </>
  );
}
