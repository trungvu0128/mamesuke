import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Ticker from './components/Ticker';
import Hero from './components/Hero';
import PriceStrip from './components/PriceStrip';
import Tokenomics from './components/Tokenomics';
import HowToBuy from './components/HowToBuy';
import Lore from './components/Lore';
import CASection from './components/CASection';
import PFPGenerator from './components/PFPGenerator';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Cursor />
      <Navbar />
      <Ticker />
      <Hero />
      <PriceStrip />
      <Tokenomics />
      <HowToBuy />
      <Lore />
      <CASection />
      <PFPGenerator />
      <Footer />
    </>
  );
}
