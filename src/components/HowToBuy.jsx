const CA = '6mbiJEHeNiZv3BfpZAugXkmhofwrpoNbdnBxbsYnpump';

const STEPS = [
  {
    num: '01',
    icon: '👛',
    title: 'Get a Wallet',
    desc: 'Download Phantom or Solflare wallet on your phone or browser. Create a new wallet and securely save your seed phrase. Never share it with anyone!',
  },
  {
    num: '02',
    icon: '💰',
    title: 'Get Some SOL',
    desc: 'Buy SOL on any major exchange (Coinbase, Binance, Kraken) and send it to your Phantom wallet address. You\'ll need SOL to pay for transactions.',
  },
  {
    num: '03',
    icon: '🔥',
    title: 'Go to Pump.fun',
    desc: 'Visit pump.fun and search for milkdog69, or use our direct link below. Connect your wallet and you\'re ready to ape in!',
  },
  {
    num: '04',
    icon: '🐶',
    title: 'Buy $milkdog69',
    desc: 'Enter the amount of SOL you want to swap, click "Buy", confirm the transaction in your wallet. Welcome to the milkdog69 family! 🥛🚀',
  },
];

export default function HowToBuy() {
  return (
    <section className="htb-section" id="how-to-buy">
      <div className="htb-inner">
        <div className="section-header">
          <div className="section-tag">🛒 HOW TO BUY</div>
          <h2 className="section-title" style={{ color: 'var(--primary)' }}>
            Get Your <span style={{ color: '#fff', WebkitTextStroke: '2px var(--primary)' }}>MILKDOG</span>
          </h2>
        </div>

        <div className="htb-grid">
          {STEPS.map((step, i) => (
            <div className="htb-card" key={i}>
              <div className="htb-step-num">STEP {step.num}</div>
              <div className="htb-icon">{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="htb-cta">
          <a
            href={`https://pump.fun/${CA}`}
            target="_blank"
            rel="noreferrer"
            className="btn-nb btn-lime"
            id="htb-buy-btn"
            style={{ fontSize: '1.2rem', padding: '16px 40px' }}
          >
            🚀 Buy $milkdog69 on Pump.fun
          </a>
        </div>
      </div>
    </section>
  );
}
