import React, { useState } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { useStore } from '../store/useStore';
import toast from 'react-hot-toast';
import '../styles/ColorPalette.css';

const skinTonePalettes = {
  fair: {
    label: 'Fair Skin',
    swatch: '#FDDBB4',
    best: [
      { color: '#7C3AED', name: 'Royal Purple', hex: '#7C3AED' },
      { color: '#059669', name: 'Emerald', hex: '#059669' },
      { color: '#2563EB', name: 'Royal Blue', hex: '#2563EB' },
      { color: '#DC2626', name: 'True Red', hex: '#DC2626' },
      { color: '#0891B2', name: 'Teal', hex: '#0891B2' },
      { color: '#9D174D', name: 'Rose Red', hex: '#9D174D' },
    ],
    avoid: [
      { color: '#FDE68A', name: 'Light Yellow', hex: '#FDE68A' },
      { color: '#FCA5A5', name: 'Pale Pink', hex: '#FCA5A5' },
      { color: '#F5F5F5', name: 'Off White', hex: '#F5F5F5' },
    ],
    neutrals: ['#1E293B', '#374151', '#4B5563'],
    tip: 'Jewel tones and deep, rich colors are your power palette. Avoid pastels that wash you out.',
  },
  light: {
    label: 'Light Skin',
    swatch: '#EBC9A0',
    best: [
      { color: '#9333EA', name: 'Violet', hex: '#9333EA' },
      { color: '#0D9488', name: 'Dark Teal', hex: '#0D9488' },
      { color: '#1D4ED8', name: 'Navy', hex: '#1D4ED8' },
      { color: '#B45309', name: 'Caramel', hex: '#B45309' },
      { color: '#BE123C', name: 'Crimson', hex: '#BE123C' },
      { color: '#166534', name: 'Forest', hex: '#166534' },
    ],
    avoid: [
      { color: '#FEF9C3', name: 'Cream', hex: '#FEF9C3' },
      { color: '#FCE7F3', name: 'Blush', hex: '#FCE7F3' },
    ],
    neutrals: ['#1E293B', '#292524', '#44403C'],
    tip: 'Earth tones and berry shades enhance your warm undertones beautifully.',
  },
  medium: {
    label: 'Medium Skin',
    swatch: '#C8956C',
    best: [
      { color: '#F59E0B', name: 'Gold', hex: '#F59E0B' },
      { color: '#D97706', name: 'Amber', hex: '#D97706' },
      { color: '#B45309', name: 'Caramel Brown', hex: '#B45309' },
      { color: '#7C3AED', name: 'Purple', hex: '#7C3AED' },
      { color: '#DC2626', name: 'Red', hex: '#DC2626' },
      { color: '#065F46', name: 'Dark Green', hex: '#065F46' },
    ],
    avoid: [
      { color: '#FDE68A', name: 'Pastel Yellow', hex: '#FDE68A' },
      { color: '#E5E7EB', name: 'Light Grey', hex: '#E5E7EB' },
    ],
    neutrals: ['#1C1917', '#292524', '#78716C'],
    tip: 'Warm golds and earthy tones are made for you. Orange and yellow are your power colors!',
  },
  olive: {
    label: 'Olive Skin',
    swatch: '#A67C52',
    best: [
      { color: '#92400E', name: 'Burnt Orange', hex: '#92400E' },
      { color: '#7C3AED', name: 'Purple', hex: '#7C3AED' },
      { color: '#0F766E', name: 'Turquoise', hex: '#0F766E' },
      { color: '#B45309', name: 'Rust', hex: '#B45309' },
      { color: '#BE123C', name: 'Burgundy', hex: '#BE123C' },
      { color: '#1D4ED8', name: 'Cobalt Blue', hex: '#1D4ED8' },
    ],
    avoid: [
      { color: '#FCA5A5', name: 'Baby Pink', hex: '#FCA5A5' },
      { color: '#BBF7D0', name: 'Mint', hex: '#BBF7D0' },
    ],
    neutrals: ['#1C1917', '#44403C', '#57534E'],
    tip: 'You can wear almost any color! Warm terracotta and deep jewel tones make your complexion glow.',
  },
  tan: {
    label: 'Tan Skin',
    swatch: '#8D5524',
    best: [
      { color: '#F59E0B', name: 'Mustard Yellow', hex: '#F59E0B' },
      { color: '#DC2626', name: 'Coral Red', hex: '#DC2626' },
      { color: '#7C3AED', name: 'Lilac Purple', hex: '#7C3AED' },
      { color: '#0D9488', name: 'Teal Green', hex: '#0D9488' },
      { color: '#D97706', name: 'Orange', hex: '#D97706' },
      { color: '#FBBF24', name: 'Gold', hex: '#FBBF24' },
    ],
    avoid: [
      { color: '#E5E7EB', name: 'Silver Grey', hex: '#E5E7EB' },
      { color: '#F5F5F5', name: 'White Beige', hex: '#F5F5F5' },
    ],
    neutrals: ['#1C1917', '#292524', '#A16207'],
    tip: 'Vibrant, warm colors are your allies. Bright yellows, oranges, and golds create stunning contrast.',
  },
  deep: {
    label: 'Deep Skin',
    swatch: '#4A2312',
    best: [
      { color: '#FCD34D', name: 'Bright Yellow', hex: '#FCD34D' },
      { color: '#34D399', name: 'Bright Green', hex: '#34D399' },
      { color: '#FB923C', name: 'Vibrant Orange', hex: '#FB923C' },
      { color: '#F472B6', name: 'Hot Pink', hex: '#F472B6' },
      { color: '#A3E635', name: 'Lime', hex: '#A3E635' },
      { color: '#38BDF8', name: 'Sky Blue', hex: '#38BDF8' },
    ],
    avoid: [
      { color: '#92400E', name: 'Dark Brown', hex: '#92400E' },
      { color: '#1C1917', name: 'Near Black', hex: '#1C1917' },
    ],
    neutrals: ['#FAFAFA', '#F8FAFC', '#E2E8F0'],
    tip: 'Bright, vivid colors make you absolutely radiant! The brighter, the better — you can pull off neons effortlessly.',
  },
};

export default function ColorPalette() {
  const { profile, addFavorite } = useStore();
  const [selected, setSelected] = useState(profile?.skinTone || 'medium');
  const [liveColor, setLiveColor] = useState(null);
  const [listening, setListening] = useState(false);

  const palette = skinTonePalettes[selected];

  const savePalette = () => {
    addFavorite({ id: Date.now(), type: 'palette', skinTone: selected, data: palette });
    toast.success('Palette saved to favorites! ');
  };

  const startVoice = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast.error('Voice not supported in your browser');
      return;
    }
    const recog = new SpeechRecognition();
    recog.start();
    setListening(true);
    recog.onresult = (e) => {
      const transcript = e.results[0][0].transcript.toLowerCase();
      setListening(false);
      if (transcript.includes('warm') || transcript.includes('tan')) { setSelected('tan'); toast(`Showing warm/tan tones`); }
      else if (transcript.includes('fair')) { setSelected('fair'); toast(`Showing fair skin palette`); }
      else if (transcript.includes('light')) { setSelected('light'); toast(`Showing light skin palette`); }
      else if (transcript.includes('medium')) { setSelected('medium'); toast(`Showing medium skin palette`); }
      else if (transcript.includes('olive')) { setSelected('olive'); toast(`Showing olive skin palette`); }
      else if (transcript.includes('deep')) { setSelected('deep'); toast(`Showing deep skin palette ✨`); }
      else { toast(`Heard: "${transcript}" — try "fair", "medium", or "deep"`); }
    };
    recog.onerror = (e) => {
      setListening(false);
      if (e.error === 'not-allowed') {
        toast.error('Microphone access denied. Please allow microphone access.');
      } else {
        toast.error(`Voice error: ${e.error}`);
      }
    };
    recog.onend = () => setListening(false);
  };

  return (
    <div className="palette-page">
      <div className="container" style={{ paddingTop: 100, paddingBottom: 60 }}>
        <div className="section-header reveal">
          <span className="eyebrow">Color Intelligence</span>
          <h1>Your Perfect <span className="gradient-text">Color Palette</span></h1>
          <p>Discover colors that make you shine based on your skin tone.</p>
        </div>

        {/* Skin tone selector */}
        <div className="skin-selector-bar reveal">
          {Object.entries(skinTonePalettes).map(([key, val]) => (
            <button
              key={key}
              className={`skin-selector-btn ${selected === key ? 'active' : ''}`}
              onClick={() => setSelected(key)}
            >
              <div className="skin-circle" style={{ background: val.swatch }}></div>
              <span>{val.label}</span>
            </button>
          ))}
          <button
            className={`voice-palette-btn ${listening ? 'listening' : ''}`}
            onClick={startVoice}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            {listening ? <Mic size={16} /> : <MicOff size={16} />} {listening ? 'Listening...' : 'Voice'}
          </button>
        </div>

        {/* Live color preview */}
        {liveColor && (
          <div className="live-preview glass reveal" style={{ borderColor: liveColor.hex }}>
            <div className="live-color-swatch" style={{ background: liveColor.hex }}></div>
            <div>
              <div className="live-color-name">{liveColor.name}</div>
              <div className="live-color-hex">{liveColor.hex}</div>
            </div>
          </div>
        )}

        {palette && (
          <div className="palette-content" style={{ animation: 'fadeInUp 0.5s ease forwards' }} key={selected}>
            {/* Header */}
            <div className="palette-header glass">
              <div className="palette-skin-preview" style={{ background: palette.swatch }}></div>
              <div className="palette-header-info">
                <h2>{palette.label} Color Guide</h2>
                <p className="palette-tip"> {palette.tip}</p>
              </div>
              <button className="btn btn-primary" onClick={savePalette}>
                ❤️ Save Palette
              </button>
            </div>

            {/* Best colors */}
            <div className="palette-section">
              <div className="palette-section-title">
                <span className="palette-badge green">✓ Best Colors for You</span>
                <p>These colors enhance your natural glow</p>
              </div>
              <div className="color-grid">
                {palette.best.map((c, i) => (
                  <div
                    key={i}
                    className="color-card"
                    onClick={() => setLiveColor(c)}
                    style={{ animationDelay: `${i * 0.05}s` }}
                  >
                    <div
                      className="color-swatch-large"
                      style={{ background: c.color }}
                    >
                      <div className="color-hover-info">
                        <span>Click to preview</span>
                      </div>
                    </div>
                    <div className="color-name">{c.name}</div>
                    <div className="color-hex">{c.hex}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Avoid colors */}
            <div className="palette-section">
              <div className="palette-section-title">
                <span className="palette-badge red">✗ Colors to Avoid</span>
                <p>These may wash out or clash with your undertones</p>
              </div>
              <div className="color-grid avoid-grid">
                {palette.avoid.map((c, i) => (
                  <div key={i} className="color-card avoid-card">
                    <div className="color-swatch-large avoid-swatch" style={{ background: c.color }}>
                      <div className="avoid-x">✗</div>
                    </div>
                    <div className="color-name">{c.name}</div>
                    <div className="color-hex">{c.hex}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Neutrals */}
            <div className="neutrals-row glass">
              <h3> Your Power Neutrals</h3>
              <div className="neutrals-swatches">
                {palette.neutrals.map((hex, i) => (
                  <div key={i} className="neutral-swatch" style={{ background: hex }} title={hex}></div>
                ))}
                <span className="neutrals-label">Use as base colors for your wardrobe</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
