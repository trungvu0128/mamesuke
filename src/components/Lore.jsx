const LORE_CHAPTERS = [
  {
    emoji: '🥛',
    title: 'The Milk Origins',
    text: `In the beginning, there was milk. A lone dog wandered the blockchain wastelands of Solana, thirsty and undiscovered. One fateful day, he found a bowl overflowing with the freshest, most based milk in all of crypto. He lapped it up — and was forever changed.`,
    bg: 'var(--primary)',
    rotate: '-2deg',
  },
  {
    emoji: '🐶',
    title: 'The Great Woof',
    text: `The dog let out a bork so powerful it echoed across the entire Solana blockchain. Every degenerate, ape, and chad within 10,000 blocks heard it. "WOOF," said the dog. "I am milkdog69. And I am here to make you rich." The devs started printing.`,
    bg: 'var(--white)',
    rotate: '1.5deg',
  },
  {
    emoji: '🔥',
    title: 'The Liquidity Sacrifice',
    text: `In a ritual older than DeFi itself, milkdog69 burned the liquidity. Not for clout. Not for attention. Because the dog wanted it that way. "If the LP burns," he said, "you know it's real." The flames lit up Solana's mempool for blocks. The community wept tears of joy.`,
    bg: 'var(--accent)',
    rotate: '-1deg',
    textColor: '#fff',
  },
  {
    emoji: '🚀',
    title: 'The Moonward Journey',
    text: `Armed with zero taxes, a revoked mint, and 1 billion tokens distributed fairly to the people, milkdog69 pointed his snout at the moon, wagged his tail, and said "we go now." The chart only knew one direction. Up. Always up. The milk was bullish.`,
    bg: 'var(--lime)',
    rotate: '1deg',
  },
];

export default function Lore() {
  return (
    <section className="lore-section" id="lore">
      <div className="lore-inner">
        <div className="section-header">
          <div className="section-tag">📖 THE LORE</div>
          <h2 className="section-title">
            The <span>Legend</span> of milkdog69
          </h2>
          <p className="lore-subtitle">
            Every great meme has an origin story. This is ours. 🐾
          </p>
        </div>

        <div className="lore-timeline">
          {LORE_CHAPTERS.map((chapter, i) => (
            <div
              key={i}
              className="lore-card"
              style={{
                background: chapter.bg,
                transform: `rotate(${chapter.rotate})`,
                color: chapter.textColor || 'var(--text-dark)',
              }}
            >
              <div className="lore-card-num">CH. {String(i + 1).padStart(2, '0')}</div>
              <div className="lore-emoji">{chapter.emoji}</div>
              <h3 className="lore-card-title">{chapter.title}</h3>
              <p className="lore-card-text">{chapter.text}</p>
            </div>
          ))}
        </div>

        {/* Closing quote */}
        <div className="lore-quote">
          <blockquote>
            "The milk was always bullish. The dog always knew."
          </blockquote>
          <cite>— milkdog69, Blockchain Philosopher 🐶🥛</cite>
        </div>
      </div>
    </section>
  );
}
