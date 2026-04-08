const CA = '6mbiJEHeNiZv3BfpZAugXkmhofwrpoNbdnBxbsYnpump';

const TICKER_ITEMS = [
  '🐶 MILKDOG69',
  '🥛 DRINK THE MILK',
  '🚀 TO THE MOON',
  '💎 DIAMOND PAWS',
  '🐶 100% FAIR LAUNCH',
  '🥛 PUMP.FUN',
  '🔥 LIQUIDITY BURNED',
  '🐾 BASED & MILKY',
  '🐶 MILKDOG69',
  '🥛 DRINK THE MILK',
  '🚀 TO THE MOON',
  '💎 DIAMOND PAWS',
];

const TICKER_ITEMS_2 = [
  '😤 NO TAXES',
  '🛡️ MINT REVOKED',
  '🐶 1 BILLION SUPPLY',
  '💰 BUY ON PUMP.FUN',
  '🐾 WEN MOON',
  '🥛 MILKY GAINS',
  '😤 NO TAXES',
  '🛡️ MINT REVOKED',
  '🐶 1 BILLION SUPPLY',
  '💰 BUY ON PUMP.FUN',
  '🐾 WEN MOON',
  '🥛 MILKY GAINS',
];

export default function Ticker() {
  return (
    <div className="full-width-ticker">
      <div className="ticker-wrap">
        <div className="ticker-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="ticker-item">
              {item}
              <span className="ticker-sep">◆</span>
            </span>
          ))}
        </div>
      </div>
      <div className="ticker-wrap ticker-secondary">
        <div className="ticker-track">
          {[...TICKER_ITEMS_2, ...TICKER_ITEMS_2].map((item, i) => (
            <span key={i} className="ticker-item">
              {item}
              <span className="ticker-sep">★</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
