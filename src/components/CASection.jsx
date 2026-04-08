import { useState } from 'react';

const CA = '6mbiJEHeNiZv3BfpZAugXkmhofwrpoNbdnBxbsYnpump';

export default function CASection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(CA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="ca-section" id="contract">
      <div className="ca-inner">
        <h2>📋 Contract Address</h2>
        <p style={{ marginBottom: '20px', fontWeight: 500, color: '#555' }}>
          Always verify the contract address before buying. DYOR!
        </p>
        <div className="ca-box">
          <div className="ca-address">{CA}</div>
          <button
            className="ca-copy-btn"
            onClick={handleCopy}
            id="ca-copy-btn"
            title="Copy contract address"
          >
            {copied ? '✅ Copied!' : '📋 Copy'}
          </button>
        </div>
      </div>
    </section>
  );
}
