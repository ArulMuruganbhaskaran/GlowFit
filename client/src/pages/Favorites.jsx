import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { Trash2, Heart } from 'lucide-react';
import toast from 'react-hot-toast';
import '../styles/Favorites.css';

const typeColors = { outfit: '#a855f7', skincare: '#06b6d4', tryon: '#ec4899', palette: '#10b981', analysis: '#f59e0b' };

export default function Favorites() {
  const { favorites, removeFavorite } = useStore();
  const [filter, setFilter] = useState('all');
  const [liked, setLiked] = useState({});

  const filtered = filter === 'all' ? favorites : favorites.filter((f) => f.type === filter);
  const types = ['all', ...new Set(favorites.map((f) => f.type))];

  const handleLike = (id) => {
    setLiked((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => setLiked((prev) => ({ ...prev, [id]: false })), 600);
  };

  return (
    <div className="favorites-page">
      <div className="container" style={{ paddingTop: 100, paddingBottom: 60 }}>
        <div className="section-header reveal">
          <span className="eyebrow">Saved Items</span>
          <h1>Your <span className="gradient-text">Favorites</span></h1>
          <p>{favorites.length} items saved to your style vault</p>
        </div>

        {/* Filter tabs */}
        {favorites.length > 0 && (
          <div className="fav-filter-tabs reveal">
            {types.map((t) => (
              <button
                key={t}
                className={`fav-filter-btn ${filter === t ? 'active' : ''}`}
                onClick={() => setFilter(t)}
              >
                {t === 'all' ? `All (${favorites.length})` : `${t.charAt(0).toUpperCase() + t.slice(1)} (${favorites.filter((f) => f.type === t).length})`}
              </button>
            ))}
          </div>
        )}

        {favorites.length === 0 ? (
          <div className="favorites-empty glass reveal">
            <div className="empty-heart"></div>
            <h3>Your Favorites Vault is Empty</h3>
            <p>Browse outfits, skincare routines, and color palettes. Hit the ❤️ button to save them here.</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="favorites-empty glass reveal">
            <div className="empty-heart"></div>
            <h3>No {filter} items saved yet</h3>
            <p>Switch to a different category or save some {filter} items!</p>
          </div>
        ) : (
          <div className="favorites-grid reveal">
            {filtered.map((item, i) => (
              <div
                key={item.id || i}
                className="fav-card glass"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="fav-card-top">
                  <div className="fav-emoji">{item.emoji || (item.type === 'palette' ? '' : '⭐')}</div>
                  <div className="fav-type-badge" style={{ background: `${typeColors[item.type]}15`, color: typeColors[item.type], borderColor: `${typeColors[item.type]}30` }}>
                    {item.type}
                  </div>
                </div>

                <div className="fav-name">{item.name || item.skinTone || 'Saved Item'}</div>

                {item.material && <div className="fav-detail">Material: {item.material}</div>}
                {item.color && <div className="fav-detail">Color: {item.color}</div>}
                {item.desc && <div className="fav-detail">{item.desc}</div>}
                {item.occasion && <div className="fav-detail">Occasion: {item.occasion}</div>}

                <div className="fav-card-actions">
                  <button
                    className={`fav-like-btn ${liked[item.id] ? 'liked' : ''}`}
                    onClick={() => handleLike(item.id)}
                  >
                    <Heart size={14} fill={liked[item.id] ? '#ec4899' : 'none'} />
                    {liked[item.id] ? 'Loved!' : 'Love it'}
                  </button>
                  <button
                    className="fav-remove-btn"
                    onClick={() => { removeFavorite(item.id); toast.success('Removed from favorites'); }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
