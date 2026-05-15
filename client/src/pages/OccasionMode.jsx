import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import toast from 'react-hot-toast';
import '../styles/OccasionMode.css';

const occasions = [
  {
    id: 'wedding',
    label: 'Wedding',
    icon: '',
    theme: { primary: '#f59e0b', secondary: '#fde68a', accent: '#d97706', bg: 'wedding', emoji: '' },
    outfits: [
      { name: 'Silk Lehenga', emoji: '', desc: 'Royal silk with heavy embroidery', color: 'Gold & Red' },
      { name: 'Embroidered Sherwani', emoji: '', desc: 'Classic punjabi style with golden border', color: 'Ivory & Gold' },
      { name: 'Designer Saree', emoji: '', desc: 'Kanjeevaram silk with zari work', color: 'Maroon & Gold' },
      { name: 'Suit + Tie', emoji: '', desc: 'Classic Western formal look', color: 'Navy Blue' },
    ],
    skincare: [
      { name: 'Illuminating Primer', emoji: '✨', desc: 'Photography-ready glow base' },
      { name: 'Long-Wear Foundation', emoji: '', desc: '24-hour staying power' },
      { name: 'Setting Spray', emoji: '', desc: 'Lock makeup for 12+ hours' },
      { name: 'Hydrating Sheet Mask', emoji: '', desc: 'Night before bridal prep' },
    ],
    accessories: [' Crown/Tiara', ' Diamond Jewelry', ' Clutch Bag', ' Heeled Sandals'],
    tip: 'Book a makeup trial run 2 weeks before the wedding. Layer sunscreen under foundation for outdoor ceremonies.',
  },
  {
    id: 'college',
    label: 'College',
    icon: '',
    theme: { primary: '#3b82f6', secondary: '#bfdbfe', accent: '#1d4ed8', bg: 'college', emoji: '' },
    outfits: [
      { name: 'Casual Denim Jacket', emoji: '', desc: 'Layered over basic tee', color: 'Light Wash + White' },
      { name: 'Comfy Joggers Set', emoji: '', desc: 'Athleisure meets campus style', color: 'Grey & Black' },
      { name: 'Floral Midi Dress', emoji: '', desc: 'Effortless feminine style', color: 'Floral Patterns' },
      { name: 'Hoodie + Jeans', emoji: '', desc: 'The ultimate college combo', color: 'Neutral tones' },
    ],
    skincare: [
      { name: 'SPF Moisturizer 2-in-1', emoji: '', desc: 'Quick morning routine' },
      { name: 'Tinted BB Cream', emoji: '✨', desc: 'Natural coverage, no effort' },
      { name: 'Lip Balm', emoji: '', desc: 'Hydrated pout all day' },
      { name: 'Facial Mist', emoji: '', desc: 'Refresh between classes' },
    ],
    accessories: [' Backpack', ' White Sneakers', ' Baseball Cap', ' Headphones'],
    tip: 'Go for comfortable, breathable fabrics! You\'ll be sitting for hours. Layers are your best friend for unpredictable AC.',
  },
  {
    id: 'party',
    label: 'Party',
    icon: '',
    theme: { primary: '#ec4899', secondary: '#fbcfe8', accent: '#be185d', bg: 'party', emoji: '' },
    outfits: [
      { name: 'Sequin Mini Dress', emoji: '✨', desc: 'Dance-floor ready shimmer', color: 'Silver & Gold' },
      { name: 'Blazer + Leather Pants', emoji: '', desc: 'Edgy chic night look', color: 'Black & Chrome' },
      { name: 'Satin Slip Dress', emoji: '', desc: 'Effortless party elegance', color: 'Champagne' },
      { name: 'Bold Crop Top + Skirt', emoji: '', desc: 'Show-stopping combo', color: 'Neon or Bright' },
    ],
    skincare: [
      { name: 'Glitter Highlighter', emoji: '✨', desc: 'Strobe for the dance floor' },
      { name: 'Club-Ready Eyeliner', emoji: '️', desc: 'Smudge-proof dramatic eye' },
      { name: 'Lip Stain', emoji: '', desc: 'Bold color that lasts all night' },
      { name: 'Anti-Shine Powder', emoji: '', desc: 'Stay matte under club lights' },
    ],
    accessories: [' High Heels', ' Mini Bag', ' Statement Earrings', ' Body Glitter'],
    tip: 'Party makeup tip: Bold eyes OR bold lips — not both. Use waterproof products and always carry blotting papers for oil control.',
  },
  {
    id: 'office',
    label: 'Office',
    icon: '',
    theme: { primary: '#6366f1', secondary: '#c7d2fe', accent: '#4338ca', bg: 'office', emoji: '' },
    outfits: [
      { name: 'Power Blazer Set', emoji: '', desc: 'Authority meets elegance', color: 'Charcoal & White' },
      { name: 'Formal Shirt + Trousers', emoji: '', desc: 'Classic professional look', color: 'Navy & Beige' },
      { name: 'Pencil Skirt Combo', emoji: '', desc: 'Business casual feminine', color: 'Black & Cream' },
      { name: 'Smart Polo + Chinos', emoji: '', desc: 'Smart casual for creative offices', color: 'Pastels' },
    ],
    skincare: [
      { name: 'Pore-Minimizing Primer', emoji: '', desc: 'Professional smooth finish' },
      { name: 'Natural-Finish Foundation', emoji: '✨', desc: 'Camera-ready for meetings' },
      { name: 'Neutral Lip Color', emoji: '', desc: 'Polished & appropriate' },
      { name: 'Eye Cream', emoji: '️', desc: 'Look awake for early meetings' },
    ],
    accessories: [' Structured Bag', '⌚ Watch', ' Block Heels', ' Leather Folder'],
    tip: 'Office style mantra: Well-fitted > expensive. Iron your clothes the night before. Opt for neutral accessories that work with multiple outfits.',
  },
];

export default function OccasionMode() {
  const [selected, setSelected] = useState(null);
  const { addFavorite, addHistory } = useStore();

  const occ = occasions.find((o) => o.id === selected);

  const handleSave = (item, type) => {
    addFavorite({ id: Date.now(), type, ...item, occasion: selected });
    addHistory({ type, name: item.name, emoji: item.emoji, occasion: selected });
    toast.success(`${item.name} saved! ❤️`);
  };

  return (
    <div className={`occasion-page ${selected ? `occasion-theme-${selected}` : ''}`}>
      <div className="container" style={{ paddingTop: 100, paddingBottom: 60 }}>
        <div className="section-header reveal">
          <span className="eyebrow">Occasion Intelligence</span>
          <h1>What's <span className="gradient-text">Your Vibe Today?</span></h1>
          <p>Select an occasion and watch the entire experience transform for you.</p>
        </div>

        {/* Occasion Cards */}
        <div className="occasion-grid reveal">
          {occasions.map((occ, i) => (
            <button
              key={occ.id}
              className={`occasion-card ${selected === occ.id ? 'active' : ''}`}
              onClick={() => setSelected(occ.id)}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="occasion-emoji">{occ.icon}</div>
              <div className="occasion-label">{occ.label}</div>
              {selected === occ.id && <div className="occasion-active-dot"></div>}
            </button>
          ))}
        </div>

        {/* Selected Mode Panel */}
        {!occ && (
          <div className="occasion-placeholder glass reveal">
            <div className="placeholder-icon"></div>
            <h3>Select an Occasion Above</h3>
            <p>The UI, recommendations, and styling tips will transform based on your choice.</p>
          </div>
        )}

        {occ && (
          <div className="occasion-content" style={{ animation: 'fadeInUp 0.5s ease forwards' }} key={occ.id}>
            {/* Banner */}
            <div className={`occasion-banner occ-${occ.id}`}>
              <div className="occ-banner-bg"></div>
              <div className="occ-banner-content">
                <div className="occ-icon-big">{occ.icon}</div>
                <div>
                  <h2>{occ.theme.emoji} {occ.label} Mode Activated</h2>
                  <p>Personalized styling for your perfect {occ.label.toLowerCase()} look</p>
                </div>
              </div>
            </div>

            <div className="occ-detail-grid">
              {/* Outfits */}
              <div className="occ-section">
                <h3> Outfit Picks</h3>
                <div className="occ-items">
                  {occ.outfits.map((item, i) => (
                    <div key={i} className="occ-item glass" style={{ animationDelay: `${i * 0.1}s` }}>
                      <div className="occ-item-emoji">{item.emoji}</div>
                      <div className="occ-item-info">
                        <div className="occ-item-name">{item.name}</div>
                        <div className="occ-item-desc">{item.desc}</div>
                        <span className="tag">{item.color}</span>
                      </div>
                      <button className="occ-save-btn" onClick={() => handleSave(item, 'outfit')}>❤️</button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skincare */}
              <div className="occ-section">
                <h3> Makeup & Skincare</h3>
                <div className="occ-items">
                  {occ.skincare.map((item, i) => (
                    <div key={i} className="occ-item glass" style={{ animationDelay: `${i * 0.1 + 0.2}s` }}>
                      <div className="occ-item-emoji">{item.emoji}</div>
                      <div className="occ-item-info">
                        <div className="occ-item-name">{item.name}</div>
                        <div className="occ-item-desc">{item.desc}</div>
                      </div>
                      <button className="occ-save-btn" onClick={() => handleSave(item, 'skincare')}>❤️</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Accessories + Tip */}
            <div className="occ-bottom-row">
              <div className="occ-accessories glass">
                <h3> Must-Have Accessories</h3>
                <div className="acc-grid">
                  {occ.accessories.map((a, i) => (
                    <div key={i} className="acc-item">{a}</div>
                  ))}
                </div>
              </div>
              <div className="occ-tip glass">
                <div className="tip-icon"></div>
                <h3>AI Stylist Tip</h3>
                <p>{occ.tip}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
