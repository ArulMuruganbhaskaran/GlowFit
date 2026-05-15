import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Zap, Star, ArrowRight, ShieldCheck, Layers, Wind, Palette, Camera, Mic, BarChart3, Heart } from 'lucide-react';
import '../styles/LandingPage.css';

const features = [
  { icon: '🌦️', title: 'Weather Intelligence', desc: 'Auto-detects temperature, humidity & UV index to suggest perfect outfits and skincare routines in real time.', color: '--neon-cyan' },
  { icon: '🍂', title: 'Seasonal Fashion', desc: 'Dynamic seasonal themes with trending collections for summer, autumn, winter, and spring styles.', color: '--neon-purple' },
  { icon: '🎉', title: 'Occasion Modes', desc: 'Wedding, college, party, office — the entire UI transforms dynamically to match your event.', color: '--neon-pink' },
  { icon: '🎨', title: 'Color Palette AI', desc: 'Skin-tone based palette matching. See which colors make you shine and which to avoid.', color: '--neon-gold' },
  { icon: '🧍', title: '3D Virtual Try-On', desc: 'Full-screen 3D avatar with floating clothes, 360° rotation, and real-time outfit switching.', color: '--neon-cyan' },
  { icon: '📸', title: 'AI Image Analysis', desc: 'Upload your photo — our AI detects skin tone, face shape, and body type for personalized style.', color: '--neon-purple' },
  { icon: '🤖', title: 'AI Voice Assistant', desc: 'Speak to your stylist. Voice-powered search, chatbot, and try-on commands — fully hands-free.', color: '--neon-pink' },
  { icon: '📊', title: 'Analytics Dashboard', desc: 'Track your style journey with usage graphs, personalized insights, and outfit history.', color: '--neon-gold' },
];

const stats = [
  { value: '50K+', label: 'Active Users' },
  { value: '200+', label: 'Outfit Styles' },
  { value: '99%', label: 'Accuracy Rate' },
  { value: '4.9★', label: 'User Rating' },
];

const testimonials = [
  { name: 'Priya Sharma', role: 'Fashion Blogger', text: 'Glow Fit completely changed how I dress. The AI suggestions are incredibly accurate!', avatar: 'P' },
  { name: 'Arjun Mehta', role: 'Software Engineer', text: 'The weather-based recommendations are genius. Never overdressed or underdressed again.', avatar: 'A' },
  { name: 'Sara Chen', role: 'Makeup Artist', text: 'The skincare AI is phenomenal. It considers UV index and humidity — so thoughtful!', avatar: 'S' },
];

// Floating clothing images
const floatingItems = [
  'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=150&h=150&fit=crop', // Dress
  'https://images.unsplash.com/photo-1594938298296-d1222455b8dc?w=150&h=150&fit=crop', // Suit
  'https://images.unsplash.com/photo-1521369909029-2afed882ba54?w=150&h=150&fit=crop', // Hat
  'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=150&h=150&fit=crop', // Lipstick
  'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=150&h=150&fit=crop', // Heels
  'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=150&h=150&fit=crop', // Scarf
  'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=150&h=150&fit=crop', // Bag
  'https://images.unsplash.com/photo-1605100804763-247f67b254a6?w=150&h=150&fit=crop'  // Ring
];

export default function LandingPage() {
  const heroRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouse = (e) => {
      setMousePos({ x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);


  return (
    <div className="landing-page">
      {/* ============ HERO ============ */}
      <section className="hero-section" ref={heroRef}>
        {/* Floating items */}
        <div className="floating-items-container">
          {floatingItems.map((url, i) => (
            <div
              key={i}
              className="floating-item"
              style={{
                '--delay': `${i * 0.6}s`,
                '--x': `${10 + i * 11}%`,
                '--duration': `${4 + i * 0.4}s`,
                backgroundImage: `url(${url})`,
              }}
            />
          ))}
        </div>

        <div className="container hero-container">
          {/* Badge */}
          <div className="hero-badge reveal">
            <Sparkles size={12} />
            <span>AI-Powered Fashion Intelligence</span>
            <span className="badge-dot"></span>
            <span>v4.0</span>
          </div>

          {/* Headline */}
          <h1
            className="hero-title reveal"
            style={{ transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -10}px)` }}
          >
            Your Personal
            <br />
            <span className="gradient-text">AI Style Genius</span>
          </h1>

          <p className="hero-subtitle reveal">
            Weather-aware, occasion-smart, voice-enabled fashion & skincare platform.
            <br />
            Dress perfectly every day — powered by artificial intelligence.
          </p>

          {/* CTAs */}
          <div className="hero-cta reveal">
            <Link to="/register" className="btn btn-primary btn-lg hero-btn-primary">
              <Sparkles size={18} />
              Start Your Journey
            </Link>
            <Link to="/login" className="btn btn-secondary btn-lg">
              Sign In
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Stats */}
          <div className="hero-stats reveal">
            {stats.map((s, i) => (
              <div key={i} className="hero-stat">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero visual */}
        <div className="hero-visual">
          <div className="hero-orb hero-orb-1"></div>
          <div className="hero-orb hero-orb-2"></div>
          <div className="hero-orb hero-orb-3"></div>
          <div className="hero-center-ring">
            <div className="ring ring-1"></div>
            <div className="ring ring-2"></div>
            <div className="ring ring-3"></div>
            <div className="hero-icon-center">
              <Sparkles size={40} />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator">
          <div className="scroll-mouse">
            <div className="scroll-wheel"></div>
          </div>
          <span>Scroll to explore</span>
        </div>
      </section>

      {/* ============ FEATURES ============ */}
      <section className="section">
        <div className="container">
          <div className="section-header reveal">
            <span className="eyebrow">Core Features</span>
            <h2>Everything You Need to <span className="gradient-text">Glow</span></h2>
            <p>12 powerful AI modules working in harmony to create your perfect style identity.</p>
          </div>

          <div className="features-grid">
            {features.map((f, i) => (
              <div
                key={i}
                className="feature-card reveal glass"
                style={{ '--delay': `${i * 0.08}s` }}
              >
                <div className="feature-icon">{f.icon}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
                <div className="feature-arrow">
                  <ArrowRight size={14} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section className="section how-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="eyebrow">How It Works</span>
            <h2>Style Intelligence in <span className="gradient-text">3 Steps</span></h2>
          </div>

          <div className="steps-container">
            <div className="step reveal">
              <div className="step-number">01</div>
              <div className="step-content">
                <div className="step-icon">📝</div>
                <h3>Create Your Profile</h3>
                <p>Tell us about your skin tone, body type, height, weight, lifestyle, and style preferences.</p>
              </div>
            </div>
            <div className="step-connector"></div>
            <div className="step reveal">
              <div className="step-number">02</div>
              <div className="step-content">
                <div className="step-icon">🤖</div>
                <h3>AI Learns Your Style</h3>
                <p>Our AI analyzes weather, season, occasion, and your profile to generate personalized recommendations.</p>
              </div>
            </div>
            <div className="step-connector"></div>
            <div className="step reveal">
              <div className="step-number">03</div>
              <div className="step-content">
                <div className="step-icon">✨</div>
                <h3>Glow Every Day</h3>
                <p>Get daily outfit + skincare routines, try on 3D outfits, and share your looks with the world.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="section">
        <div className="container">
          <div className="section-header reveal">
            <span className="eyebrow">Testimonials</span>
            <h2>Loved by <span className="gradient-text">Thousands</span></h2>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card glass reveal">
                <div className="testimonial-stars">{'★'.repeat(5)}</div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{t.avatar}</div>
                  <div>
                    <div className="author-name">{t.name}</div>
                    <div className="author-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA BANNER ============ */}
      <section className="section">
        <div className="container">
          <div className="cta-banner reveal glass-strong">
            <div className="cta-glow"></div>
            <div className="cta-content">
              <h2>Ready to Transform Your Style?</h2>
              <p>Join 50,000+ users who've discovered their perfect look with Glow Fit AI.</p>
              <div className="flex gap-4 justify-center mt-8">
                <Link to="/register" className="btn btn-primary btn-lg">
                  <Sparkles size={18} />
                  Get Started Free
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="landing-footer">
        <div className="container">
          <div className="footer-logo">
            <Sparkles size={16} />
            <span className="font-orbitron">GLOWFIT</span>
          </div>
          <p className="footer-tagline">AI-Powered Fashion & Skincare Intelligence</p>
          <p className="footer-copy">© 2026 Glow Fit. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
