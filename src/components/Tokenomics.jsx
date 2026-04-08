const STATS = [
  {
    icon: '🐶',
    label: 'Total Supply',
    value: '1,000,000,000',
    color: 'primary',
  },
  {
    icon: '💸',
    label: 'Buy / Sell Tax',
    value: '0 / 0',
    color: 'accent',
  },
  {
    icon: '🔥',
    label: 'Liquidity',
    value: 'BURNED',
    color: 'lime',
  },
  {
    icon: '🔒',
    label: 'Mint Authority',
    value: 'REVOKED',
    color: 'blue',
  },
];

export default function Tokenomics() {
  return (
    <section className="section" id="tokenomics">
      <div className="section-header">
        <div className="section-tag">📊 TOKENOMICS</div>
        <h2 className="section-title">
          Pure <span>Meme</span> Energy
        </h2>
      </div>

      <div className="tknx-grid">
        {STATS.map((s, i) => (
          <div className="tknx-card" key={i}>
            <span className="tknx-icon">{s.icon}</span>
            <div className="tknx-label">{s.label}</div>
            <div className="tknx-value">{s.value}</div>
          </div>
        ))}
      </div>

      <p className="tknx-desc">
        🐶 milkdog69 is a 100% community-driven, fair-launched meme token on{' '}
        <strong>Pump.fun</strong>. No pre-sale, no team allocation, no hidden wallets.
        Just pure milky dog energy from day one. The dev bought and the community
        is running the show. Drink the milk, hold the dog! 🥛🚀
      </p>
    </section>
  );
}
