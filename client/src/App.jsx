import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import './index.css';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import OccasionMode from './pages/OccasionMode';
import ColorPalette from './pages/ColorPalette';
import TryOnStudio from './pages/TryOnStudio';
import ImageAnalysis from './pages/ImageAnalysis';
import History from './pages/History';
import Favorites from './pages/Favorites';
import Contact from './pages/Contact';
import SharePage from './pages/SharePage';

import Navbar from './components/Navbar';
import ChatbotWidget from './components/ChatbotWidget';
import BgMesh from './components/BgMesh';
import CustomCursor from './components/CustomCursor';

// Store
import { useStore } from './store/useStore';

function RouteObserver() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const timeout = setTimeout(() => {
      const observer = new IntersectionObserver(
        (entries) => entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible');
        }),
        { threshold: 0.1 }
      );
      document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }, 100);
    return () => clearTimeout(timeout);
  }, [location.pathname]);

  return null;
}

function ProtectedRoute({ children }) {
  const { user } = useStore();
  return user ? children : <Navigate to="/login" replace />;
}

function AppLayout({ children }) {
  const { theme } = useStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <>
      <BgMesh />
      <Navbar />
      <main className="page-wrapper">{children}</main>
      <ChatbotWidget />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'rgba(10, 10, 20, 0.95)',
            color: '#f8fafc',
            border: '1px solid rgba(168, 85, 247, 0.3)',
            backdropFilter: 'blur(20px)',
            fontFamily: "'Inter', sans-serif",
          },
        }}
      />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteObserver />
      <CustomCursor />
      <Routes>
        <Route path="/" element={<AppLayout><LandingPage /></AppLayout>} />
        <Route path="/login" element={<><BgMesh /><LoginPage /></>} />
        <Route path="/register" element={<><BgMesh /><RegisterPage /></>} />
        <Route path="/dashboard" element={<AppLayout><ProtectedRoute><Dashboard /></ProtectedRoute></AppLayout>} />
        <Route path="/occasion" element={<AppLayout><ProtectedRoute><OccasionMode /></ProtectedRoute></AppLayout>} />
        <Route path="/palette" element={<AppLayout><ProtectedRoute><ColorPalette /></ProtectedRoute></AppLayout>} />
        <Route path="/tryon" element={<AppLayout><ProtectedRoute><TryOnStudio /></ProtectedRoute></AppLayout>} />
        <Route path="/analyze" element={<AppLayout><ProtectedRoute><ImageAnalysis /></ProtectedRoute></AppLayout>} />
        <Route path="/history" element={<AppLayout><ProtectedRoute><History /></ProtectedRoute></AppLayout>} />
        <Route path="/favorites" element={<AppLayout><ProtectedRoute><Favorites /></ProtectedRoute></AppLayout>} />
        <Route path="/contact" element={<AppLayout><Contact /></AppLayout>} />
        <Route path="/share/:token" element={<AppLayout><SharePage /></AppLayout>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
