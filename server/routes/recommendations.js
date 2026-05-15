const express = require('express');
const router = express.Router();
const fetch = require('node-fetch');
const authMiddleware = require('../middleware/auth');

// ===== Outfit Recommendation Engine =====
const outfitsByOccasion = {
  wedding: [
    { emoji: '👗', name: 'Silk Saree', material: 'Silk', color: 'Gold', desc: 'Classic elegance for weddings' },
    { emoji: '🥻', name: 'Anarkali Suit', material: 'Georgette', color: 'Royal Blue', desc: 'Flared kurta with heavy embroidery' },
    { emoji: '👘', name: 'Lehenga Choli', material: 'Velvet', color: 'Maroon', desc: 'Traditional bridal ensemble' },
    { emoji: '✨', name: 'Banarasi Silk Saree', material: 'Banarasi Silk', color: 'Crimson', desc: 'Handwoven luxury for special occasions' },
  ],
  college: [
    { emoji: '👕', name: 'Crop Top + Jeans', material: 'Cotton', color: 'White', desc: 'Casual & effortlessly cool' },
    { emoji: '🧥', name: 'Denim Jacket + Tee', material: 'Denim', color: 'Blue', desc: 'Layered college-ready look' },
    { emoji: '👗', name: 'Floral Midi Dress', material: 'Chiffon', color: 'Multicolor', desc: 'Breezy feminine style' },
    { emoji: '🩱', name: 'Co-ord Set', material: 'Linen', color: 'Beige', desc: 'Matching top & bottom for a put-together look' },
  ],
  party: [
    { emoji: '✨', name: 'Sequin Mini Dress', material: 'Sequin', color: 'Gold', desc: 'Shine all night long' },
    { emoji: '👗', name: 'Bodycon Slip Dress', material: 'Satin', color: 'Black', desc: 'Sleek and sophisticated' },
    { emoji: '🥂', name: 'Jumpsuit', material: 'Crepe', color: 'Wine', desc: 'One-piece glamour' },
    { emoji: '💃', name: 'Ruffle Gown', material: 'Organza', color: 'Emerald', desc: 'Show-stopping party piece' },
  ],
  office: [
    { emoji: '👔', name: 'Blazer + Trousers', material: 'Wool Blend', color: 'Navy', desc: 'Power dressing at its finest' },
    { emoji: '👗', name: 'Shift Dress', material: 'Ponte', color: 'Charcoal', desc: 'Professional and polished' },
    { emoji: '🧥', name: 'Pencil Skirt + Blouse', material: 'Rayon', color: 'Teal', desc: 'Classic office femininity' },
    { emoji: '💼', name: 'Formal Kurti Set', material: 'Cotton Blend', color: 'Slate', desc: 'Ethnic-corporate fusion' },
  ],
  casual: [
    { emoji: '👕', name: 'Relaxed Tee + Chinos', material: 'Cotton', color: 'Sage', desc: 'Weekend comfort look' },
    { emoji: '🩳', name: 'Linen Shorts Set', material: 'Linen', color: 'Cream', desc: 'Breathable casual elegance' },
    { emoji: '👗', name: 'Sundress', material: 'Jersey', color: 'Coral', desc: 'Easy breezy everyday wear' },
    { emoji: '🧦', name: 'Athleisure Set', material: 'Spandex Blend', color: 'Lavender', desc: 'Sporty chic for errands' },
  ],
};

// ===== Skincare Engine =====
const skincareByCondition = {
  summer: {
    oily: [
      { emoji: '🧴', step: '1. Cleanser', product: 'Salicylic Acid Face Wash', benefit: 'Controls excess sebum' },
      { emoji: '🧪', step: '2. Toner', product: 'Witch Hazel Toner', benefit: 'Minimizes pores' },
      { emoji: '🌞', step: '3. Moisturizer', product: 'Oil-Free Gel Cream', benefit: 'Hydrates without grease' },
      { emoji: '☀️', step: '4. Sunscreen', product: 'SPF 50 Matte Sunscreen', benefit: 'Protects and controls shine' },
    ],
    dry: [
      { emoji: '🧴', step: '1. Cleanser', product: 'Cream Cleanser', benefit: 'Gentle, non-stripping formula' },
      { emoji: '💧', step: '2. Serum', product: 'Hyaluronic Acid Serum', benefit: 'Deep hydration boost' },
      { emoji: '🌿', step: '3. Moisturizer', product: 'Rich Face Cream with Ceramides', benefit: 'Repairs moisture barrier' },
      { emoji: '☀️', step: '4. Sunscreen', product: 'SPF 50 Hydrating Sunscreen', benefit: 'Moisturizing sun protection' },
    ],
    combination: [
      { emoji: '🧴', step: '1. Cleanser', product: 'Gentle Foaming Cleanser', benefit: 'Balances without over-drying' },
      { emoji: '🧪', step: '2. Toner', product: 'AHA/BHA Toner', benefit: 'Exfoliates and balances' },
      { emoji: '💧', step: '3. Serum', product: 'Niacinamide Serum', benefit: 'Regulates oil in T-zone' },
      { emoji: '🌿', step: '3. Moisturizer', product: 'Lightweight Gel Moisturizer', benefit: 'Hydrates without clogging pores' },
      { emoji: '☀️', step: '4. Sunscreen', product: 'SPF 40+ Broad Spectrum', benefit: 'Daily UV protection' },
    ],
    sensitive: [
      { emoji: '🧴', step: '1. Cleanser', product: 'Micellar Water', benefit: 'Zero-irritant gentle cleanse' },
      { emoji: '🌸', step: '2. Serum', product: 'Centella Asiatica Serum', benefit: 'Calms redness and irritation' },
      { emoji: '💆', step: '3. Moisturizer', product: 'Aloe-based Soothing Cream', benefit: 'Anti-inflammatory hydration' },
      { emoji: '☀️', step: '4. Sunscreen', product: 'Mineral SPF 50', benefit: 'Gentle, physical sun protection' },
    ],
  },
  winter: {
    oily: [
      { emoji: '🧴', step: '1. Cleanser', product: 'Gentle Gel Cleanser', benefit: 'Cleanses without overdrying in cold' },
      { emoji: '💧', step: '2. Serum', product: 'Hyaluronic Acid Serum', benefit: 'Prevents winter-induced deshyration' },
      { emoji: '🌿', step: '3. Moisturizer', product: 'Lightweight Hydrating Lotion', benefit: 'Light barrier against cold' },
      { emoji: '☀️', step: '4. Sunscreen', product: 'SPF 30+', benefit: 'Yes, UV rays in winter too!' },
    ],
    dry: [
      { emoji: '🧴', step: '1. Cleanser', product: 'Oil Cleanser', benefit: 'Dissolves impurities gently' },
      { emoji: '💧', step: '2. Serum', product: 'Vitamin E + Hyaluronic Serum', benefit: 'Intense moisture lock-in' },
      { emoji: '🫙', step: '3. Moisturizer', product: 'Shea Butter Night Cream', benefit: 'Deep nourishment overnight' },
      { emoji: '🔥', step: '4. Face Oil', product: 'Rosehip Facial Oil', benefit: 'Seals in moisture, prevents flaking' },
    ],
    combination: [
      { emoji: '🧴', step: '1. Cleanser', product: 'Hydrating Foam Cleanser', benefit: 'Cleanses and preserves moisture' },
      { emoji: '🌿', step: '2. Serum', product: 'Ceramide Serum', benefit: 'Strengthens winter-stressed skin barrier' },
      { emoji: '💆', step: '3. Moisturizer', product: 'Comfort Cream', benefit: 'Balanced winter hydration' },
    ],
    sensitive: [
      { emoji: '🌸', step: '1. Cleanser', product: 'Cream-to-milk Cleanser', benefit: 'Ultra-gentle winter care' },
      { emoji: '🌿', step: '2. Moisturizer', product: 'Oat-based Barrier Cream', benefit: 'Soothes winter sensitivity and dryness' },
    ],
  },
  spring: {
    combination: [
      { emoji: '🌸', step: '1. Cleanser', product: 'Brightening Face Wash', benefit: 'Refreshes and renews post-winter skin' },
      { emoji: '✨', step: '2. Serum', product: 'Vitamin C Serum', benefit: 'Radiance boost for spring glow' },
      { emoji: '💧', step: '3. Moisturizer', product: 'Lightweight Gel Cream', benefit: 'Fresh, airy hydration' },
    ],
    oily: [
      { emoji: '🧴', step: '1. Cleanser', product: 'ACV Toning Cleanser', benefit: 'Controls spring breakouts' },
      { emoji: '🌿', step: '2. Moisturizer', product: 'Mattifying Moisturizer', benefit: 'Keeps spring shine at bay' },
    ],
    dry: [
      { emoji: '💧', step: '1. Serum', product: 'Bakuchiol Retinol Alternative', benefit: 'Gentle spring renewal for dry skin' },
      { emoji: '🌺', step: '2. Moisturizer', product: 'Rose-infused Day Cream', benefit: 'Hydrates and brightens' },
    ],
    sensitive: [
      { emoji: '🌼', step: '1. Cleanser', product: 'Chamomile Cleanser', benefit: 'Allergy season calming' },
      { emoji: '🌿', step: '2. Moisturizer', product: 'Probiotic Cream', benefit: 'Strengthens skin microbiome' },
    ],
  },
  fall: {
    combination: [
      { emoji: '🍂', step: '1. Exfoliant', product: 'AHA Exfoliating Toner', benefit: 'Prep skin for season change' },
      { emoji: '🌿', step: '2. Serum', product: 'Peptide Serum', benefit: 'Anti-aging for fall' },
      { emoji: '💧', step: '3. Moisturizer', product: 'Comfort Moisturizer', benefit: 'Transitions between seasons smoothly' },
    ],
    dry: [
      { emoji: '🫙', step: '1. Treatment', product: 'Lactic Acid Lotion', benefit: 'Gentle exfoliation to combat dry patches' },
      { emoji: '🌿', step: '2. Moisturizer', product: 'Emollient Rich Cream', benefit: 'Prepares skin for winter ahead' },
    ],
    oily: [
      { emoji: '🍁', step: '1. Serum', product: 'Retinol Starter Serum', benefit: 'Best time to introduce retinol' },
      { emoji: '💆', step: '2. Moisturizer', product: 'Squalane Moisturizer', benefit: 'Non-comedogenic fall hydration' },
    ],
    sensitive: [
      { emoji: '🍂', step: '1. Barrier Repair', product: 'Ceramide Barrier Cream', benefit: 'Strengthens against fall allergens' },
    ],
  },
};

// Helper: detect current season
function getCurrentSeason(hemisphere = 'northern') {
  const month = new Date().getMonth();
  if (hemisphere === 'northern') {
    if (month >= 2 && month <= 4) return 'spring';
    if (month >= 5 && month <= 7) return 'summer';
    if (month >= 8 && month <= 10) return 'fall';
    return 'winter';
  } else {
    if (month >= 2 && month <= 4) return 'fall';
    if (month >= 5 && month <= 7) return 'winter';
    if (month >= 8 && month <= 10) return 'spring';
    return 'summer';
  }
}

// GET /api/recommendations/weather — proxy + fallback
router.get('/weather', authMiddleware, async (req, res) => {
  try {
    const { lat, lon, city } = req.query;
    const apiKey = process.env.OPENWEATHER_API_KEY;

    if (apiKey && (lat || city)) {
      const url = lat
        ? `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
        : `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

      const resp = await fetch(url);
      if (resp.ok) {
        const data = await resp.json();
        return res.json({
          city: data.name,
          country: data.sys?.country,
          temp: Math.round(data.main?.temp),
          feels_like: Math.round(data.main?.feels_like),
          humidity: data.main?.humidity,
          condition: data.weather?.[0]?.main,
          description: data.weather?.[0]?.description,
          icon: data.weather?.[0]?.icon,
          season: getCurrentSeason(),
          live: true,
        });
      }
    }

    // Mock fallback
    const season = getCurrentSeason();
    const mockData = {
      spring: { temp: 22, condition: 'Clear', description: 'Clear skies', humidity: 55 },
      summer: { temp: 34, condition: 'Sunny', description: 'Hot and sunny', humidity: 45 },
      fall: { temp: 18, condition: 'Clouds', description: 'Partly cloudy', humidity: 65 },
      winter: { temp: 10, condition: 'Rain', description: 'Light rain showers', humidity: 75 },
    };

    res.json({
      city: city || 'Your Location',
      temp: mockData[season].temp,
      condition: mockData[season].condition,
      description: mockData[season].description,
      humidity: mockData[season].humidity,
      season,
      live: false,
    });
  } catch (err) {
    console.error('Weather error:', err);
    res.status(500).json({ error: 'Failed to fetch weather data' });
  }
});

// POST /api/recommendations/outfit
router.post('/outfit', authMiddleware, (req, res) => {
  try {
    const { occasion = 'casual', season, skinTone, bodyType, gender } = req.body;
    const outfits = outfitsByOccasion[occasion] || outfitsByOccasion.casual;

    // Shuffle and return top 4
    const shuffled = [...outfits].sort(() => Math.random() - 0.5);

    res.json({
      outfits: shuffled.slice(0, 4).map((o, i) => ({ ...o, id: `outfit-${occasion}-${i}-${Date.now()}` })),
      occasion,
      season: season || getCurrentSeason(),
      tip: `Perfect picks for a ${occasion} occasion in ${season || getCurrentSeason()}! 💜`,
    });
  } catch (err) {
    console.error('Outfit recommendation error:', err);
    res.status(500).json({ error: 'Failed to generate outfit recommendations' });
  }
});

// POST /api/recommendations/skincare
router.post('/skincare', authMiddleware, (req, res) => {
  try {
    const { skinType = 'combination', season } = req.body;
    const currentSeason = season || getCurrentSeason();
    const seasonData = skincareByCondition[currentSeason] || skincareByCondition.summer;
    const routine = seasonData[skinType] || seasonData.combination;

    res.json({
      routine,
      skinType,
      season: currentSeason,
      tip: `This routine is optimized for ${skinType} skin in ${currentSeason}! ✨`,
    });
  } catch (err) {
    console.error('Skincare recommendation error:', err);
    res.status(500).json({ error: 'Failed to generate skincare recommendations' });
  }
});

// GET /api/recommendations/season
router.get('/season', (req, res) => {
  const season = getCurrentSeason();
  const themes = {
    spring: { emoji: '🌸', colors: ['#F9A8D4', '#86EFAC', '#FDE68A'], mood: 'Fresh & Floral' },
    summer: { emoji: '☀️', colors: ['#FCD34D', '#FB923C', '#F87171'], mood: 'Bold & Vibrant' },
    fall: { emoji: '🍂', colors: ['#D97706', '#92400E', '#78350F'], mood: 'Warm & Cozy' },
    winter: { emoji: '❄️', colors: ['#BAE6FD', '#C7D2FE', '#DDD6FE'], mood: 'Cool & Elegant' },
  };

  res.json({ season, ...themes[season] });
});

module.exports = router;
