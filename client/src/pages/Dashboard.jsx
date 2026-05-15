import React, { useState, useEffect } from 'react';
import { Cloud, Sun, Snowflake, Droplets, Wind, Thermometer, Heart, Bookmark, ArrowRight, RefreshCw, Moon } from 'lucide-react';
import { useStore } from '../store/useStore';
import toast from 'react-hot-toast';
import '../styles/Dashboard.css';

// Mock weather data based on current conditions
const weatherProfiles = {
  sunny: { icon: '☀️', temp: 32, humidity: 45, uv: 8, wind: 12, desc: 'Sunny & Hot', type: 'sunny' },
  rainy: { icon: '🌧️', temp: 22, humidity: 85, uv: 2, wind: 20, desc: 'Rainy & Humid', type: 'rainy' },
  cold: { icon: '❄️', temp: 8, humidity: 60, uv: 3, wind: 15, desc: 'Cold & Windy', type: 'cold' },
  cloudy: { icon: '⛅', temp: 25, humidity: 65, uv: 4, wind: 10, desc: 'Partly Cloudy', type: 'cloudy' },
};

const getSeasonData = () => {
  const month = new Date().getMonth() + 1; // India-based
  if (month >= 3 && month <= 5) return { season: 'Spring', icon: '🌸', colors: ['#ec4899', '#f59e0b', '#10b981'], bg: 'spring' };
  if (month >= 6 && month <= 8) return { season: 'Summer', icon: '☀️', colors: ['#f59e0b', '#ef4444', '#fb923c'], bg: 'summer' };
  if (month >= 9 && month <= 11) return { season: 'Autumn', icon: '🍂', colors: ['#d97706', '#b45309', '#78350f'], bg: 'autumn' };
  return { season: 'Winter', icon: '❄️', colors: ['#3b82f6', '#6366f1', '#8b5cf6'], bg: 'winter' };
};

const outfitRecommendations = {
  sunny: [
    { name: 'Flowy Sundress', emoji: '👗', material: 'Breathable cotton', color: 'Pastels', why: 'Light & UV-reflective' },
    { name: 'Linen Co-ord Set', emoji: '👔', material: 'Pure linen', color: 'White/Beige', why: 'Maximum breathability' },
    { name: 'Shorts + Tank', emoji: '🩳', material: 'Jersey', color: 'Light tones', why: 'Perfect for heat' },
    { name: 'Wide-Brim Hat', emoji: '👒', material: 'Straw', color: 'Natural', why: 'UV protection essential' },
  ],
  rainy: [
    { name: 'Trench Coat', emoji: '🧥', material: 'Water-resistant', color: 'Olive/Khaki', why: 'Stylish wet weather' },
    { name: 'Waterproof Boots', emoji: '👢', material: 'Rubber sole', color: 'Black', why: 'Keep feet dry' },
    { name: 'Dark Denim Jeans', emoji: '👖', material: 'Thick denim', color: 'Indigo', why: 'Hides rain splash' },
    { name: 'Umbrella Dress', emoji: '🌂', material: 'Polyester', color: 'Navy', why: 'Classic rainy look' },
  ],
  cold: [
    { name: 'Wool Overcoat', emoji: '🧥', material: 'Merino wool', color: 'Charcoal', why: 'Best insulation' },
    { name: 'Cashmere Sweater', emoji: '🧶', material: 'Cashmere', color: 'Burgundy', why: 'Warm & luxurious' },
    { name: 'Thermal Layers', emoji: '🧣', material: 'Fleece', color: 'Dark tones', why: 'Layering essential' },
    { name: 'Ankle Boots', emoji: '👢', material: 'Leather', color: 'Brown', why: 'Warm & trendy' },
  ],
  cloudy: [
    { name: 'Light Jacket', emoji: '🧥', material: 'Cotton blend', color: 'Sage green', why: 'Perfect transitional' },
    { name: 'High-Waist Jeans', emoji: '👖', material: 'Stretch denim', color: 'Light wash', why: 'Versatile & trendy' },
    { name: 'Sneakers', emoji: '👟', material: 'Canvas', color: 'White', why: 'Casual & comfy' },
    { name: 'Midi Skirt', emoji: '👗', material: 'Chiffon', color: 'Floral', why: 'Cloudy day vibes' },
  ],
};

const skincareRecommendations = {
  sunny: [
    { name: 'SPF 50+ Sunscreen', emoji: '🧴', priority: 'MUST HAVE', desc: 'UV index is 8 — reapply every 2 hours' },
    { name: 'Vitamin C Serum', emoji: '✨', priority: 'MORNING', desc: 'Antioxidant protection from sun damage' },
    { name: 'Lightweight Gel Moisturizer', emoji: '💧', priority: 'DAILY', desc: 'Low humidity needs light hydration' },
    { name: 'Aloe Vera Gel', emoji: '🌿', priority: 'AFTER SUN', desc: 'Soothe any sun exposure' },
  ],
  rainy: [
    { name: 'Oil-Control Toner', emoji: '🧴', priority: 'MORNING', desc: 'High humidity increases sebum production' },
    { name: 'Mattifying Moisturizer', emoji: '💆', priority: 'DAILY', desc: 'Keep skin balanced in humidity' },
    { name: 'Waterproof Sunscreen', emoji: '☂️', priority: 'MUST HAVE', desc: 'UV rays penetrate clouds' },
    { name: 'Clay Mask', emoji: '🌿', priority: 'WEEKLY', desc: 'Control excess oil buildup' },
  ],
  cold: [
    { name: 'Rich Barrier Cream', emoji: '🧴', priority: 'MUST HAVE', desc: 'Cold air strips skin moisture' },
    { name: 'Hyaluronic Acid', emoji: '💧', priority: 'MORNING', desc: 'Extra hydration layer essential' },
    { name: 'Overnight Sleeping Mask', emoji: '🌙', priority: 'NIGHTLY', desc: 'Repair during sleep' },
    { name: 'Lip Balm SPF', emoji: '💋', priority: 'DAILY', desc: 'Protect chapped lips from cold' },
  ],
  cloudy: [
    { name: 'SPF 30 Sunscreen', emoji: '🧴', priority: 'MUST HAVE', desc: 'Clouds don\'t block UV rays' },
    { name: 'Niacinamide Serum', emoji: '✨', priority: 'MORNING', desc: 'Brightening & pore-minimizing' },
    { name: 'Hydrating Moisturizer', emoji: '💧', priority: 'DAILY', desc: 'Normal hydration routine' },
    { name: 'Eye Cream', emoji: '👁️', priority: 'NIGHTLY', desc: 'Reduce dark circles' },
  ],
};

const trendingItems = {
  Spring: ['Floral Maxi Dress 🌸', 'Pastel Blazer 💙', 'White Sneakers 👟', 'Cherry Blossom Print 🌺'],
  Summer: ['Crochet Tops 🌊', 'Linen Wide Pants 🌿', 'Platform Sandals 👡', 'Bold Color Blocking 🎨'],
  Autumn: ['Leather Trench 🍂', 'Cozy Knit Sets 🧶', 'Ankle Boots 👢', 'Warm Earth Tones 🤎'],
  Winter: ['Oversized Coats ❄️', 'Faux Fur Accents 🐾', 'Velvet Pieces 💜', 'Monochrome Looks ⚫'],
};

export default function Dashboard() {
  const { user, addFavorite, addHistory } = useStore();
  const [weather, setWeather] = useState(null);
  const [seasonData] = useState(getSeasonData());
  const [activeWeather, setActiveWeather] = useState('sunny');
  const [loading, setLoading] = useState(true);
  const [particles, setParticles] = useState([]);
  const [timeOfDay, setTimeOfDay] = useState(new Date().getHours() >= 18 || new Date().getHours() < 5 ? 'night' : 'day');

  useEffect(() => {
    // Simulate weather detection
    const detect = async () => {
      setLoading(true);
      await new Promise((r) => setTimeout(r, 1500));
      // Use current month to determine likely weather
      const month = new Date().getMonth() + 1;
      let type = 'sunny';
      if (month >= 6 && month <= 9) type = 'rainy';
      else if (month <= 2 || month === 12) type = 'cold';
      else if (month >= 3 && month <= 5) type = 'sunny';
      else type = 'cloudy';
      setWeather(weatherProfiles[type]);
      setActiveWeather(type);
      setLoading(false);
    };
    detect();

    // Seasonal particles
    const ps = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
    }));
    setParticles(ps);
  }, []);

  const refreshWeather = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    const types = ['sunny', 'rainy', 'cold', 'cloudy'];
    const type = types[Math.floor(Math.random() * types.length)];
    setWeather(weatherProfiles[type]);
    setActiveWeather(type);
    setLoading(false);
    toast.success('Weather refreshed!');
  };

  const saveOutfit = (outfit) => {
    addFavorite({ id: Date.now(), type: 'outfit', ...outfit });
    addHistory({ type: 'outfit', name: outfit.name, emoji: outfit.emoji, occasion: 'weather-based' });
    toast.success(`${outfit.name} saved to favorites! ❤️`);
  };

  const outfits = outfitRecommendations[activeWeather] || [];
  const skincare = skincareRecommendations[activeWeather] || [];
  const trending = trendingItems[seasonData.season] || [];

  return (
    <div className={`dashboard-page season-${seasonData.bg}`}>
      {/* Seasonal particles */}
      <div className="seasonal-particles">
        {particles.map((p) => (
          <div
            key={p.id}
            className={`particle particle-${seasonData.bg}`}
            style={{
              left: `${p.left}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          >
            {seasonData.bg === 'winter' ? '❄' : seasonData.bg === 'autumn' ? '🍂' : seasonData.bg === 'spring' ? '🌸' : '✦'}
          </div>
        ))}
      </div>

      <div className="container" style={{ paddingTop: 100, paddingBottom: 60 }}>
        {/* Header */}
        <div className="dashboard-header reveal">
          <div>
            <div className="badge badge-purple" style={{ marginBottom: 12 }}>
              {seasonData.icon} {seasonData.season} Collection Active
            </div>
            <h1>Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 18 ? 'Afternoon' : 'Evening'}, <span className="gradient-text">{user?.name?.split(' ')[0] || 'Stylist'}</span> ✨</h1>
            <p className="text-muted mt-2">Your personalized AI recommendations for today</p>
          </div>
        </div>

        {/* Weather Card */}
        <div className="weather-banner glass reveal">
          {loading ? (
            <div className="weather-loading">
              <div className="shimmer-bar"></div>
              <div className="shimmer-bar short"></div>
            </div>
          ) : weather && (
            <>
              <div className="weather-left">
                <div className="weather-icon-big">{weather.icon}</div>
                <div>
                  <div className="weather-temp">{weather.temp}°C</div>
                  <div className="weather-desc">{weather.desc}</div>
                  <div className="badge badge-cyan mt-2">📍 Auto-detected</div>
                </div>
              </div>
              <div className="weather-metrics">
                <div className="metric">
                  <Droplets size={18} className="metric-icon cyan" />
                  <span className="metric-val">{weather.humidity}%</span>
                  <span className="metric-label">Humidity</span>
                </div>
                <div className="metric">
                  <Sun size={18} className="metric-icon yellow" />
                  <span className="metric-val">{weather.uv}</span>
                  <span className="metric-label">UV Index</span>
                </div>
                <div className="metric">
                  <Wind size={18} className="metric-icon blue" />
                  <span className="metric-val">{weather.wind} km/h</span>
                  <span className="metric-label">Wind</span>
                </div>
              </div>
              <button className="weather-refresh" onClick={refreshWeather}>
                <RefreshCw size={14} /> Refresh
              </button>
            </>
          )}
        </div>

        {/* Weather selector tabs */}
        <div className="weather-tabs reveal">
          {Object.keys(weatherProfiles).map((type) => (
            <button
              key={type}
              className={`weather-tab ${activeWeather === type ? 'active' : ''}`}
              onClick={() => { setActiveWeather(type); setWeather(weatherProfiles[type]); }}
            >
              {weatherProfiles[type].icon} {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        <div className="dashboard-grid">
          {/* Day / Night Context Header (applies to routines) */}
          <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '12px', marginBottom: '8px', alignItems: 'center' }}>
             <span className="text-muted" style={{ fontSize: '0.9rem' }}>Routine Mode:</span>
             <button className={`weather-tab ${timeOfDay === 'day' ? 'active' : ''}`} onClick={() => setTimeOfDay('day')} style={{ margin: 0 }}>
               <Sun size={14} style={{ marginRight: '4px' }} /> Day
             </button>
             <button className={`weather-tab ${timeOfDay === 'night' ? 'active' : ''}`} onClick={() => setTimeOfDay('night')} style={{ margin: 0 }}>
               <Moon size={14} style={{ marginRight: '4px' }} /> Night
             </button>
          </div>

          {/* Outfit Recommendations */}
          <div className="reco-section reveal">
            <div className="reco-header">
              <h2>👕 Outfit Recommendations</h2>
              <span className="badge badge-purple">For {weather?.desc || 'Today'}</span>
            </div>
            <div className="reco-cards">
              {outfits.map((item, i) => (
                <div key={i} className="reco-card glass">
                  <div className="reco-emoji">{item.emoji}</div>
                  <div className="reco-info">
                    <div className="reco-name">{item.name}</div>
                    <div className="reco-details">
                      <span className="tag">{item.material}</span>
                      <span className="tag">{item.color}</span>
                    </div>
                    <div className="reco-why">💡 {item.why}</div>
                  </div>
                  <button className="reco-save-btn" onClick={() => saveOutfit(item)}>
                    <Heart size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Skincare Recommendations */}
          <div className="reco-section reveal">
            <div className="reco-header">
              <h2>🧴 Skincare Routine</h2>
              <span className="badge badge-cyan">UV {weather?.uv || 4} Index</span>
            </div>
            <div className="reco-cards">
              {skincare
                .filter(item => timeOfDay === 'day' 
                  ? ['MORNING', 'DAILY', 'MUST HAVE'].includes(item.priority)
                  : ['NIGHTLY', 'WEEKLY', 'DAILY'].includes(item.priority))
                .map((item, i) => (
                <div key={i} className="reco-card glass">
                  <div className="reco-emoji">{item.emoji}</div>
                  <div className="reco-info">
                    <div className="reco-name">{item.name}</div>
                    <div className="reco-details">
                      <span className={`tag ${item.priority === 'MUST HAVE' ? 'tag-urgent' : ''}`}>{item.priority}</span>
                    </div>
                    <div className="reco-why">💡 {item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trending This Season */}
        <div className="trending-section reveal">
          <div className="reco-header">
            <h2>{seasonData.icon} Trending This {seasonData.season}</h2>
            <span className="badge badge-green">🔥 Hot Right Now</span>
          </div>
          <div className="trending-grid">
            {trending.map((item, i) => (
              <div key={i} className="trending-item glass">
                <span>{item}</span>
                <ArrowRight size={14} className="trending-arrow" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
