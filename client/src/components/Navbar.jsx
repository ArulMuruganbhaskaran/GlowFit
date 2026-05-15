import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Sparkles, Menu, X, LogOut, User, Sun, Moon, LayoutDashboard, PartyPopper, Palette, Accessibility, Camera, History, Heart, Mail } from 'lucide-react';
import { useStore } from '../store/useStore';
import { SlideTabs } from './ui/SlideTabs';
import ProfileModal from './ProfileModal';
import '../styles/Navbar.css';

const navLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { to: '/occasion', label: 'Occasions', icon: <PartyPopper size={18} /> },
  { to: '/palette', label: 'Palette', icon: <Palette size={18} /> },
  { to: '/tryon', label: 'Try-On', icon: <Accessibility size={18} /> },
  { to: '/analyze', label: 'AI Analysis', icon: <Camera size={18} /> },
  { to: '/history', label: 'History', icon: <History size={18} /> },
  { to: '/favorites', label: 'Favorites', icon: <Heart size={18} /> },
  { to: '/contact', label: 'Contact', icon: <Mail size={18} /> },
];

export default function Navbar() {
  const { user, logout, theme, toggleTheme } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="navbar-inner">
          {/* Logo */}
          <Link to="/" className="navbar-logo">
            <div className="logo-icon">
              <Sparkles size={18} />
            </div>
            <span className="logo-text font-orbitron">GLOW<span>FIT</span></span>
          </Link>

          {/* Desktop Links */}
          {user && (
            <div className="navbar-links">
               <SlideTabs 
                 tabs={navLinks.map(link => link.label)} 
                 activeTab={navLinks.findIndex(link => location.pathname === link.to) !== -1 ? navLinks.findIndex(link => location.pathname === link.to) : 0}
                 onChange={(i) => navigate(navLinks[i].to)}
               />
            </div>
          )}

          {/* Actions */}
          <div className="navbar-actions">
            <button className="btn-theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {user ? (
              <>
                <button className="user-chip" onClick={() => setShowProfile(true)} style={{ background: 'var(--bg-card)', cursor: 'pointer' }}>
                  <User size={14} />
                  <span>{user.name?.split(' ')[0]}</span>
                </button>
                <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
                  <LogOut size={14} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary btn-sm">Login</Link>
                <Link to="/register" className="btn btn-primary btn-sm">Get Started</Link>
              </>
            )}
            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-inner">
          {user && navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`mobile-nav-link ${location.pathname === link.to ? 'active' : ''}`}
            >
              <span className="nav-icon">{link.icon}</span>
              {link.label}
            </Link>
          ))}
          {!user && (
            <>
              <Link to="/login" className="mobile-nav-link">Login</Link>
              <Link to="/register" className="mobile-nav-link">Get Started</Link>
            </>
          )}
        </div>
      </div>
      <ProfileModal isOpen={showProfile} onClose={() => setShowProfile(false)} />
    </>
  );
}
