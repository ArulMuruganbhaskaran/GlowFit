/**
 * Glow Fit API Service
 * Centralised HTTP client for all backend calls.
 * Falls back gracefully if server is offline (frontend still works standalone via Zustand).
 */

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function getToken() {
  try {
    const raw = localStorage.getItem('glowfit-store');
    if (!raw) return null;
    const store = JSON.parse(raw);
    return store?.state?.token || null;
  } catch {
    return null;
  }
}

async function request(method, path, body, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      ...(body ? { body: JSON.stringify(body) } : {}),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    return data;
  } catch (err) {
    // If server is offline, return null so callers can use local fallback
    if (err.name === 'TypeError' || err.message?.includes('Failed to fetch')) {
      console.warn('[GlowFit API] Server offline, using local fallback');
      return null;
    }
    throw err;
  }
}

export const api = {
  // Auth
  register: (data) => request('POST', '/auth/register', data),
  login: (data) => request('POST', '/auth/login', data),
  getProfile: () => request('GET', '/auth/profile'),
  updateProfile: (data) => request('PUT', '/auth/profile', data),

  // Recommendations
  getWeather: (params) => request('GET', `/recommendations/weather?${new URLSearchParams(params)}`),
  getOutfits: (data) => request('POST', '/recommendations/outfit', data),
  getSkincare: (data) => request('POST', '/recommendations/skincare', data),
  getSeason: () => request('GET', '/recommendations/season'),

  // History
  getHistory: (limit = 50) => request('GET', `/history?limit=${limit}`),
  addHistory: (data) => request('POST', '/history', data),
  deleteHistoryItem: (id) => request('DELETE', `/history/${id}`),
  clearHistory: () => request('DELETE', '/history'),
  getHistoryStats: () => request('GET', '/history/stats'),

  // Favorites
  getFavorites: () => request('GET', '/favorites'),
  addFavorite: (data) => request('POST', '/favorites', data),
  removeFavorite: (id) => request('DELETE', `/favorites/${id}`),
  clearFavorites: () => request('DELETE', '/favorites'),

  // Shares
  createShare: (data) => request('POST', '/share', data),
  getShare: (token) => request('GET', `/share/${token}`),
  listShares: () => request('GET', '/share'),
  deleteShare: (token) => request('DELETE', `/share/${token}`),

  // Upload
  uploadImage: async (file, analysisData = {}) => {
    const token = getToken();
    const formData = new FormData();
    formData.append('image', file);
    Object.entries(analysisData).forEach(([k, v]) => formData.append(k, v));

    try {
      const res = await fetch(`${BASE_URL}/upload`, {
        method: 'POST',
        headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: formData,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      return data;
    } catch (err) {
      if (err.name === 'TypeError') return null;
      throw err;
    }
  },

  // Health check
  health: () => request('GET', '/health'),
};

export default api;
