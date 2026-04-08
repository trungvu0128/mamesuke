import { useState, useRef } from 'react';

const CA = '6mbiJEHeNiZv3BfpZAugXkmhofwrpoNbdnBxbsYnpump';
const MASCOT_URL = 'https://cdn.dexscreener.com/cms/images/KHlKsAQtaJ4yJfNk?width=800&height=800&quality=95&format=auto';

const TITLE_LETTERS = ['M', 'I', 'L', 'K', 'D', 'O', 'G', '6', '9'];

export default function Hero() {
  const [boopCount, setBoopCount] = useState(0);
  const [isBooped, setIsBooped] = useState(false);
  const audioRef = useRef(null);

  const handleBoop = () => {
    setBoopCount((c) => c + 1);
    setIsBooped(true);
    setTimeout(() => setIsBooped(false), 600);
  };

  return (
    <section className="hero-section" id="home">
      {/* Background Text */}
      <div className="hero-bg-text">milkdog69</div>

      {/* Floating decorations */}
      {['🥛', '🐶', '🍼', '🐾', '🥛', '🐶', '💧', '🐾'].map((emoji, i) => (
        <div
          key={i}
          className="floating-milk"
          style={{
            left: `${8 + i * 12}%`,
            top: `${10 + (i % 3) * 25}%`,
            animationDelay: `${i * 1.5}s`,
            fontSize: `${1.5 + (i % 3) * 0.8}rem`,
          }}
        >
          {emoji}
        </div>
      ))}

      <div className="hero-inner">
        {/* Left: Text */}
        <div className="hero-left">
          <div className="hero-tag">🥛 SOLANA MEME TOKEN</div>

          <h1 className="hero-title">
            {TITLE_LETTERS.map((letter, i) => (
              <span key={i} className="chaotic-text">
                {letter}
              </span>
            ))}
            <br />
            <span className="highlight">IS HERE</span>
          </h1>

          <p className="hero-subtitle">
            The milkiest dog on Solana is here to take over! 🐶🥛
            100% fair launch, no taxes, no BS — just pure milky gains
            on pump.fun. Woof woof to the moon! 🚀
          </p>

          <div className="hero-cta-row">
            <a
              href={`https://pump.fun/${CA}`}
              target="_blank"
              rel="noreferrer"
              className="btn-nb btn-accent"
              id="hero-buy-btn"
            >
              🚀 Buy on Pump.fun
            </a>
            <a
              href={`https://dexscreener.com/solana/ba8jjwzn8dodpxghgzn3xhk6nxpg2tzq9n8xmutwj7v7`}
              target="_blank"
              rel="noreferrer"
              className="btn-nb btn-dark"
              id="hero-chart-btn"
            >
              📈 Chart
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://x.com/i/communities/2038474331315913050"
              target="_blank"
              rel="noreferrer"
              className="social-btn"
              id="social-twitter"
              title="Twitter"
            >
              𝕏
            </a>
            <a
              href="https://www.tiktok.com/@milk.dog.69"
              target="_blank"
              rel="noreferrer"
              className="social-btn"
              id="social-tiktok"
              title="TikTok"
            >
              🎵
            </a>
            <a
              href="https://www.instagram.com/p/DWzvecRlnHx/"
              target="_blank"
              rel="noreferrer"
              className="social-btn"
              id="social-instagram"
              title="Instagram"
            >
              📸
            </a>
            <a
              href={`https://pump.fun/${CA}`}
              target="_blank"
              rel="noreferrer"
              className="social-btn"
              id="social-pump"
              title="Pump.fun"
            >
              🔥
            </a>
          </div>
        </div>

        {/* Right: Mascot */}
        <div className="mascot-frame">
          <div
            className={`mascot-wrapper${isBooped ? ' booped' : ''}`}
            onClick={handleBoop}
            id="mascot-img"
            title="Click to boop!"
          >
            <img
              src={MASCOT_URL}
              alt="milkdog69 mascot — a cute milky dog"
            />
            {boopCount > 0 && (
              <div className="boop-badge">BOOPS: {boopCount} 🐾</div>
            )}
          </div>
          <p className="mascot-hint">
            {boopCount === 0
              ? '👆 Click to boop the dog!'
              : boopCount < 5
              ? '🥛 Keep booping for rewards!'
              : boopCount < 10
              ? '🐶 So milky, much boop!'
              : '💎 LEGENDARY MILKDOG BOOPER!'}
          </p>
        </div>
      </div>
    </section>
  );
}
