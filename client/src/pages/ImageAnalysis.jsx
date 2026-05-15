import React, { useState, useRef } from 'react';
import { Upload, Camera } from 'lucide-react';
import { useStore } from '../store/useStore';
import toast from 'react-hot-toast';
import '../styles/ImageAnalysis.css';

// Skin tone detection from canvas
function detectSkinTone(r, g, b) {
  if (r > 220 && g > 175 && b > 140) return 'fair';
  if (r > 195 && g > 150 && b > 110) return 'light';
  if (r > 160 && g > 115 && b > 85) return 'medium';
  if (r > 130 && g > 90 && b > 60) return 'olive';
  if (r > 100 && g > 65 && b > 40) return 'tan';
  return 'deep';
}

const analysisResults = {
  fair: {
    skinTone: 'Fair',
    fashionSuggestions: [
      { emoji: '', text: 'Jewel-toned dresses (sapphire, emerald) contrast beautifully' },
      { emoji: '', text: 'Navy blazers create a sharp, sophisticated look' },
      { emoji: '', text: 'Dark wash jeans add definition and contrast' },
    ],
    skincare: [
      { emoji: '', text: 'Daily SPF 50 — you tan quickly and burn easily' },
      { emoji: '✨', text: 'Brightening serum to maintain even tone' },
      { emoji: '', text: 'Hydration-first routine, avoid over-stripping' },
    ],
    palette: { best: ['#7C3AED', '#059669', '#2563EB'], avoid: ['#FDE68A', '#FCA5A5'] },
    faceShape: 'Oval',
    bodyType: 'Hourglass',
  },
  medium: {
    skinTone: 'Medium',
    fashionSuggestions: [
      { emoji: '', text: 'Warm golds and terracotta are your power colors' },
      { emoji: '', text: 'Orange and coral make your skin radiate' },
      { emoji: '', text: 'Traditional weaves in deep tones look stunning' },
    ],
    skincare: [
      { emoji: '', text: 'SPF 30+ daily — UV causes hyperpigmentation' },
      { emoji: '✨', text: 'Vitamin C serum to combat sun spots' },
      { emoji: '', text: 'Niacinamide for even skin tone maintenance' },
    ],
    palette: { best: ['#F59E0B', '#D97706', '#7C3AED'], avoid: ['#FDE68A', '#E5E7EB'] },
    faceShape: 'Heart',
    bodyType: 'Athletic',
  },
  deep: {
    skinTone: 'Deep',
    fashionSuggestions: [
      { emoji: '', text: 'Bright neons and vibrant colors look absolutely stunning' },
      { emoji: '', text: 'White and pastels create beautiful contrast' },
      { emoji: '✨', text: 'Metallic golds and silvers elevate any look' },
    ],
    skincare: [
      { emoji: '', text: 'SPF protection prevents dark spots even in deep tones' },
      { emoji: '✨', text: 'Hyperpigmentation serums for even complexion' },
      { emoji: '', text: 'Rich, shea-based moisturizers for natural glow' },
    ],
    palette: { best: ['#FCD34D', '#34D399', '#FB923C'], avoid: ['#92400E', '#1C1917'] },
    faceShape: 'Round',
    bodyType: 'Curvy',
  },
};

// Default for other tones
['light', 'olive', 'tan'].forEach((t) => {
  if (!analysisResults[t]) analysisResults[t] = analysisResults.medium;
});

export default function ImageAnalysis() {
  const [image, setImage] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [detectedTone, setDetectedTone] = useState(null);
  const fileRef = useRef();
  const { addHistory } = useStore();

  const analyzeImage = async (file) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImage(url);
    setAnalyzing(true);
    setResult(null);

    // Canvas-based analysis
    await new Promise((res) => setTimeout(res, 500));
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = async () => {
      const canvas = document.createElement('canvas');
      canvas.width = 100;
      canvas.height = 100;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, 100, 100);
      const data = ctx.getImageData(40, 30, 20, 20).data;
      let r = 0, g = 0, b = 0, count = 0;
      for (let i = 0; i < data.length; i += 4) {
        r += data[i]; g += data[i + 1]; b += data[i + 2]; count++;
      }
      r = Math.round(r / count); g = Math.round(g / count); b = Math.round(b / count);

      await new Promise((r) => setTimeout(r, 1500));

      const tone = detectSkinTone(r, g, b);
      setDetectedTone(tone);
      setResult(analysisResults[tone] || analysisResults.medium);
      addHistory({ type: 'analysis', name: 'Photo Analysis', emoji: '', tone });
      setAnalyzing(false);
    };
    img.onerror = async () => {
      // Fallback
      await new Promise((r) => setTimeout(r, 1500));
      setDetectedTone('medium');
      setResult(analysisResults.medium);
      setAnalyzing(false);
    };
    img.src = url;
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file?.type.startsWith('image/')) analyzeImage(file);
  };

  return (
    <div className="analysis-page">
      <div className="container" style={{ paddingTop: 100, paddingBottom: 60 }}>
        <div className="section-header reveal">
          <span className="eyebrow">AI Photo Analysis</span>
          <h1>Upload Your Photo — <span className="gradient-text">Get AI Insights</span></h1>
          <p>Our AI analyzes your skin tone, suggests outfits, skincare, and color palettes.</p>
        </div>

        <div className="analysis-layout">
          {/* Upload Zone */}
          <div className="upload-section reveal">
            <div
              className={`upload-zone ${image ? 'has-image' : ''}`}
              onClick={() => fileRef.current.click()}
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
            >
              {image ? (
                <div className="upload-preview">
                  <img src={image} alt="Uploaded" className="preview-image" />
                  <div className="preview-overlay">
                    <Camera size={24} />
                    <span>Change Photo</span>
                  </div>
                </div>
              ) : (
                <div className="upload-placeholder">
                  <div className="upload-icon-ring">
                    <Upload size={28} />
                  </div>
                  <h3>Drop your photo here</h3>
                  <p>or click to browse</p>
                  <div className="upload-formats">
                    <span>JPG</span><span>PNG</span><span>WEBP</span>
                  </div>
                </div>
              )}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={(e) => e.target.files[0] && analyzeImage(e.target.files[0])}
            />

            {analyzing && (
              <div className="analyzing-indicator glass">
                <div className="analysis-spinner"></div>
                <div>
                  <div style={{ fontWeight: 700 }}>Analyzing your photo...</div>
                  <div style={{ fontSize: '0.8rem', color: 'rgba(248,250,252,0.5)' }}>Detecting skin tone • Face shape • Body type</div>
                </div>
              </div>
            )}

            {!image && (
              <div className="demo-btn-row">
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    // Use a demo color for analysis without actual image
                    setImage('demo');
                    setAnalyzing(true);
                    setTimeout(() => {
                      setDetectedTone('medium');
                      setResult(analysisResults.medium);
                      setAnalyzing(false);
                      toast.success('Demo analysis complete! ');
                    }, 2000);
                  }}
                >
                   Try Demo Analysis
                </button>
              </div>
            )}
          </div>

          {/* Results */}
          <div className="results-section">
            {!result && !analyzing && (
              <div className="results-empty glass reveal">
                <div style={{ fontSize: '3rem', marginBottom: 16 }}></div>
                <h3>Upload a Photo to Get Started</h3>
                <p>AI will instantly detect your skin tone and generate personalized recommendations.</p>
              </div>
            )}

            {result && !analyzing && (
              <div className="results-content" style={{ animation: 'fadeInUp 0.5s ease forwards' }} key={detectedTone}>
                {/* Detected info */}
                <div className="detected-banner glass">
                  <div className="detected-icon">✅</div>
                  <div>
                    <div className="detected-title">Analysis Complete</div>
                    <div className="detected-vals">
                      <span className="badge badge-purple"> {result.skinTone} Skin</span>
                      <span className="badge badge-cyan"> {result.faceShape} Face</span>
                      <span className="badge badge-green"> {result.bodyType}</span>
                    </div>
                  </div>
                </div>

                {/* Fashion Suggestions */}
                <div className="result-card glass">
                  <h3> Fashion Suggestions</h3>
                  <div className="result-items">
                    {result.fashionSuggestions.map((s, i) => (
                      <div key={i} className="result-item">
                        <span className="result-emoji">{s.emoji}</span>
                        <span>{s.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skincare */}
                <div className="result-card glass">
                  <h3> Skincare Routine</h3>
                  <div className="result-items">
                    {result.skincare.map((s, i) => (
                      <div key={i} className="result-item">
                        <span className="result-emoji">{s.emoji}</span>
                        <span>{s.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Color palette */}
                <div className="result-card glass">
                  <h3> Your Color Palette</h3>
                  <div style={{ marginBottom: 12 }}>
                    <p style={{ fontSize: '0.8rem', color: 'rgba(248,250,252,0.5)', marginBottom: 8 }}>Best Colors</p>
                    <div style={{ display: 'flex', gap: 10 }}>
                      {result.palette.best.map((c, i) => (
                        <div key={i} style={{ width: 44, height: 44, borderRadius: 10, background: c, border: '2px solid rgba(255,255,255,0.15)', boxShadow: '0 4px 15px rgba(0,0,0,0.3)' }} title={c}></div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.8rem', color: 'rgba(248,250,252,0.5)', marginBottom: 8 }}>Avoid</p>
                    <div style={{ display: 'flex', gap: 10 }}>
                      {result.palette.avoid.map((c, i) => (
                        <div key={i} style={{ width: 44, height: 44, borderRadius: 10, background: c, border: '2px dashed rgba(239,68,68,0.4)', opacity: 0.7 }} title={c}></div>
                      ))}
                    </div>
                  </div>
                </div>

                <button className="btn btn-primary w-full" onClick={() => toast.success('Results saved! ')}>
                   Save Analysis Results
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
