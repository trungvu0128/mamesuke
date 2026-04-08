const CA = '6mbiJEHeNiZv3BfpZAugXkmhofwrpoNbdnBxbsYnpump';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">🐶 milkdog69</div>
      <p className="footer-desc">
        The milkiest dog on Solana. 100% fair launch. 0% taxes. 100% vibes. 🥛
      </p>
      <div className="footer-links">
        <a href={`https://pump.fun/${CA}`} target="_blank" rel="noreferrer">
          🔥 Pump.fun
        </a>
        <a
          href="https://dexscreener.com/solana/ba8jjwzn8dodpxghgzn3xhk6nxpg2tzq9n8xmutwj7v7"
          target="_blank"
          rel="noreferrer"
        >
          📊 DexScreener
        </a>
        <a
          href="https://x.com/i/communities/2038474331315913050"
          target="_blank"
          rel="noreferrer"
        >
          𝕏 Twitter
        </a>
        <a
          href="https://www.tiktok.com/@milk.dog.69"
          target="_blank"
          rel="noreferrer"
        >
          🎵 TikTok
        </a>
        <a
          href="https://www.instagram.com/p/DWzvecRlnHx/"
          target="_blank"
          rel="noreferrer"
        >
          📸 Instagram
        </a>
      </div>
      <p className="footer-copy">
        © 2025 milkdog69. Not financial advice. Meme coins are highly speculative.
        Always do your own research. 🐾
      </p>
    </footer>
  );
}
