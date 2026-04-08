import { useState } from 'react';
import { FaTwitter, FaTiktok, FaInstagram, FaBars } from 'react-icons/fa';
import { MdContentCopy, MdCheck } from 'react-icons/md';

const CA = '6mbiJEHeNiZv3BfpZAugXkmhofwrpoNbdnBxbsYnpump';

export default function Navbar() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(CA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <nav className="navbar">
      <a href="#home" className="navbar-logo">
        <img
          src="https://cdn.dexscreener.com/cms/images/KHlKsAQtaJ4yJfNk?width=800&height=800&quality=95&format=auto"
          alt="milkdog69 mascot"
        />
        milkdog69
      </a>

      <ul className="navbar-links">
        <li><a href="#tokenomics">Tokenomics</a></li>
        <li><a href="#how-to-buy">How To Buy</a></li>
        <li><a href="#lore">Lore</a></li>
        <li><a href="#pfp">PFP Gen</a></li>
        <li>
          <a
            href={`https://twitter.com/i/communities/2038474331315913050`}
            target="_blank"
            rel="noreferrer"
          >
            <FaTwitter />
          </a>
        </li>
        <li>
          <a
            href={`https://www.tiktok.com/@milk.dog.69`}
            target="_blank"
            rel="noreferrer"
          >
            <FaTiktok />
          </a>
        </li>
      </ul>

      <a
        href={`https://pump.fun/${CA}`}
        target="_blank"
        rel="noreferrer"
        className="btn-nb btn-accent"
      >
        🚀 Buy Now
      </a>
    </nav>
  );
}
