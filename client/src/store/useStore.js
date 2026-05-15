import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set, get) => ({
      // Auth
      user: null,
      token: null,
      setUser: (user, token) => set({ user, token: token || get().token }),
      logout: () => set({ user: null, token: null }),

      // Theme
      theme: 'dark',
      toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),

      // Profile data (derived from user or fallback defaults)
      profile: {
        skinTone: 'medium',
        skinType: 'combination',
        bodyType: 'average',
        height: 170,
        weight: 65,
        gender: 'female',
        lifestyle: 'casual',
      },
      setProfile: (profile) => set({ profile }),

      // Weather
      weather: null,
      setWeather: (weather) => set({ weather }),

      // Favorites
      favorites: [],
      addFavorite: (item) => {
        const { favorites } = get();
        if (!favorites.find((f) => f.id === item.id)) {
          set({ favorites: [...favorites, item] });
        }
      },
      removeFavorite: (id) => {
        set({ favorites: get().favorites.filter((f) => f.id !== id) });
      },
      setFavorites: (favorites) => set({ favorites }),
      isFavorite: (id) => get().favorites.some((f) => f.id === id),

      // History
      history: [],
      addHistory: (item) => {
        set((state) => ({
          history: [{ ...item, timestamp: Date.now(), id: Date.now() }, ...state.history.slice(0, 49)],
        }));
      },
      setHistory: (history) => set({ history }),
      clearHistory: () => set({ history: [] }),

      // Occasion
      currentOccasion: null,
      setOccasion: (occ) => set({ currentOccasion: occ }),

      // Try-on avatar
      avatarConfig: {
        height: 170,
        weight: 65,
        outfit: 0,
        color: '#a855f7',
      },
      setAvatarConfig: (config) => set((state) => ({ avatarConfig: { ...state.avatarConfig, ...config } })),
    }),
    {
      name: 'glowfit-store',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        profile: state.profile,
        favorites: state.favorites,
        history: state.history,
      }),
    }
  )
);
