const PRICE_DATA = {
  price: '$0.0000228',
  marketCap: '$22.7K',
  volume24h: '$627K',
  change24h: '-31.43%',
  buys24h: '7,951',
  sells24h: '6,284',
};

export default function PriceStrip() {
  return (
    <div className="price-strip">
      <div className="price-stat">
        <span className="price-stat-label">Price</span>
        <span className="price-stat-value">{PRICE_DATA.price}</span>
      </div>
      <div className="price-divider" />
      <div className="price-stat">
        <span className="price-stat-label">Market Cap</span>
        <span className="price-stat-value">{PRICE_DATA.marketCap}</span>
      </div>
      <div className="price-divider" />
      <div className="price-stat">
        <span className="price-stat-label">24h Volume</span>
        <span className="price-stat-value">{PRICE_DATA.volume24h}</span>
      </div>
      <div className="price-divider" />
      <div className="price-stat">
        <span className="price-stat-label">24h Change</span>
        <span className={`price-stat-value ${PRICE_DATA.change24h.startsWith('-') ? 'red' : 'green'}`}>
          {PRICE_DATA.change24h}
        </span>
      </div>
      <div className="price-divider" />
      <div className="price-stat">
        <span className="price-stat-label">24h Buys</span>
        <span className="price-stat-value green">{PRICE_DATA.buys24h}</span>
      </div>
      <div className="price-divider" />
      <div className="price-stat">
        <span className="price-stat-label">24h Sells</span>
        <span className="price-stat-value red">{PRICE_DATA.sells24h}</span>
      </div>
    </div>
  );
}
