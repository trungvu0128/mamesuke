import { useState, useRef } from 'react';

const MASCOT_URL = 'https://cdn.dexscreener.com/cms/images/KHlKsAQtaJ4yJfNk?width=800&height=800&quality=95&format=auto';
const API_URL = 'https://meme-generator.trungvudev.xyz/api/generate';
const API_KEY = '8fc43ac7-d52e-494a-92a5-56853287c348';

const MEME_NAMES = [
  'Sigma Milkdog', 'Based Woofer', 'Milky Chad', 'Diamond Paws',
  'Lactose King', 'Pump.fun Legend', 'Milkdoge Supreme', 'SOL Puppy',
  'Woof Wizard', 'The Milkinator', 'Galaxy Brained Dog', 'Based & Milky',
];

const PROMPT_PILLS = [
  '🐶 milkdog in a suit drinking milk',
  '🥛 astronaut milkdog on the moon',
  '💎 diamond hands milkdog',
  '🔥 milkdog with laser eyes',
  '🚀 milkdog riding a rocket',
  '👑 milkdog as a king',
];

export default function PFPGenerator() {
  const [userImage, setUserImage] = useState(null);   // File object
  const [imagePreview, setImagePreview] = useState(MASCOT_URL);
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedBlob, setGeneratedBlob] = useState(null);
  const [generatedUrl, setGeneratedUrl] = useState(null);
  const [memeName, setMemeName] = useState('');
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUserImage(file);
    setImagePreview(URL.createObjectURL(file));
    setGeneratedUrl(null);
    setGeneratedBlob(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (!file) return;
    setUserImage(file);
    setImagePreview(URL.createObjectURL(file));
    setGeneratedUrl(null);
    setGeneratedBlob(null);
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt first!');
      return;
    }
    setError('');
    setIsLoading(true);
    setGeneratedUrl(null);

    try {
      const formData = new FormData();
      formData.append('prompt', prompt);

      if (userImage) {
        // User uploaded a file — send File directly
        formData.append('image', userImage);
      } else {
        // Use CDN URL string
        formData.append('image', MASCOT_URL);
      }

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'X-API-KEY': API_KEY },
        body: formData,
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Generation failed');
      }

      // Streamed binary image
      const blob = await response.blob();
      if (generatedUrl) URL.revokeObjectURL(generatedUrl);
      const url = URL.createObjectURL(blob);
      setGeneratedBlob(blob);
      setGeneratedUrl(url);
      setMemeName(MEME_NAMES[Math.floor(Math.random() * MEME_NAMES.length)]);
    } catch (err) {
      setError(err.message || 'Something went wrong. Try again!');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (!generatedBlob) return;
    const link = document.createElement('a');
    link.href = URL.createObjectURL(generatedBlob);
    link.download = 'milkdog69-pfp.png';
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const handlePillClick = (pillText) => {
    setPrompt(pillText.replace(/^[^\s]+ /, '')); // strip leading emoji
  };

  return (
    <section className="pfp-section" id="pfp">
      <div className="pfp-inner">
        <div className="section-header">
          <div className="section-tag">🎨 AI PFP GENERATOR</div>
          <h2 className="section-title">
            Make Your <span>Milkdog</span> PFP
          </h2>
          <p style={{ color: '#666', fontWeight: 500, marginTop: 8 }}>
            Generate a custom meme profile picture using AI. Powered by the milkdog69 vibes! 🐶✨
          </p>
        </div>

        <div className="pfp-grid">
          {/* Left: Upload Panel */}
          <div className="pfp-upload-panel">
            <label style={{ fontFamily: "'Luckiest Guy', cursive", letterSpacing: 1 }}>
              📸 Your Image (or use the mascot)
            </label>
            <div
              className="pfp-dropzone"
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              onClick={() => fileInputRef.current?.click()}
              id="pfp-dropzone"
              title="Click or drag an image here"
            >
              <img src={imagePreview} alt="Image to be transformed" />
              <div className="drop-label">📁 Click or drag to upload your own image</div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handleFileChange}
              id="pfp-file-input"
            />
            {userImage && (
              <button
                className="btn-nb"
                onClick={() => {
                  setUserImage(null);
                  setImagePreview(MASCOT_URL);
                }}
                style={{ fontSize: '0.85rem', padding: '8px 16px' }}
              >
                ↩ Reset to Mascot
              </button>
            )}
          </div>

          {/* Right: Controls */}
          <div className="pfp-control-panel">
            <div>
              <label>✏️ Describe your PFP</label>
              <textarea
                className="pfp-textarea"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. milkdog in a suit drinking a glass of milk, anime style..."
                id="pfp-prompt-input"
              />
            </div>

            <div>
              <label style={{ marginBottom: 8, display: 'block' }}>
                💡 Quick Prompts
              </label>
              <div className="pfp-pills">
                {PROMPT_PILLS.map((pill, i) => (
                  <button
                    key={i}
                    className="pfp-pill"
                    onClick={() => handlePillClick(pill)}
                    id={`pfp-pill-${i}`}
                  >
                    {pill}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div style={{
                color: '#FF5566',
                background: '#fff',
                border: '2px solid #FF5566',
                padding: '10px 14px',
                fontWeight: 600,
                fontSize: '0.9rem',
              }}>
                ⚠️ {error}
              </div>
            )}

            <button
              className="btn-nb btn-accent"
              onClick={handleGenerate}
              disabled={isLoading}
              id="pfp-generate-btn"
              style={{ fontSize: '1.1rem', padding: '14px 28px', opacity: isLoading ? 0.7 : 1 }}
            >
              {isLoading ? '⏳ Generating...' : '✨ Generate PFP'}
            </button>

            {/* Result */}
            {isLoading && (
              <div className="pfp-loading">
                <div className="pfp-spinner" />
                <span>🐶 AI is brewing your milkdog PFP...</span>
              </div>
            )}

            {generatedUrl && !isLoading && (
              <div className="pfp-result">
                <img src={generatedUrl} alt="Generated milkdog PFP" id="pfp-result-img" />
                <div className="pfp-result-overlay">
                  <span className="pfp-meme-name">🐶 {memeName}</span>
                  <button
                    className="btn-nb btn-lime"
                    onClick={handleDownload}
                    id="pfp-download-btn"
                    style={{ fontSize: '0.85rem', padding: '8px 16px' }}
                  >
                    💾 Save PFP
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
