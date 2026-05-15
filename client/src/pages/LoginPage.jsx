import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react';
import { useStore } from '../store/useStore';
import toast from 'react-hot-toast';
import api from '../services/api';
import '../styles/Auth.css';

export default function LoginPage() {
  const navigate = useNavigate();
  const { setUser } = useStore();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState('login');
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!form.email || !form.password) {
      setError('Please fill in all fields');
      toast.error('Please fill in all fields');
      return;
    }
    setLoading(true);

    try {
      // Try backend API first
      const data = await api.login({ email: form.email, password: form.password });

      if (data) {
        // Backend success
        setUser(data.user, data.token);
        toast.success(data.message || `Welcome back, ${data.user.name}! ✨`);
        navigate('/dashboard');
      } else {
        // Server offline — try localStorage fallback
        const savedUsers = JSON.parse(localStorage.getItem('glowfit-users') || '[]');
        const user = savedUsers.find((u) => u.email === form.email && u.password === form.password);
        if (user) {
          setUser(user, null);
          toast.success(`Welcome back, ${user.name}! ✨ (offline mode)`);
          navigate('/dashboard');
        } else {
          setError('Invalid email or password.');
          toast.error('Invalid credentials. Try registering first.');
        }
      }
    } catch (err) {
      const msg = err.message || 'Login failed. Please try again.';
      setError(msg);
      toast.error(msg);
    }

    setLoading(false);
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    if (!form.email) {
      toast.error('Please enter your email address to reset password');
      return;
    }
    setLoading(true);
    // Simulate API call for password reset
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    toast.success(`Password reset link sent to ${form.email}! ✉️`);
    setView('login');
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Left Panel */}
        <div className="auth-visual">
          <div className="auth-visual-content">
            <div className="auth-logo">
              <Sparkles size={24} />
              <span className="font-orbitron">GLOWFIT</span>
            </div>
            <h2>{view === 'login' ? 'Welcome Back to Your Style Universe' : 'Password Recovery'}</h2>
            <p>{view === 'login' ? 'Your AI-powered fashion & skincare companion is waiting.' : 'Get back to your personalized styling journey seamlessly.'}</p>
            <div className="auth-visual-features">
              {['🌦️ Weather-smart outfits', '🎨 Skin-tone palettes', '🤖 Voice assistant', '📊 Style analytics'].map((f, i) => (
                <div key={i} className="auth-feature-item">
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="auth-orb auth-orb-1"></div>
          <div className="auth-orb auth-orb-2"></div>
        </div>

        {/* Right Panel - Form */}
        <div className="auth-form-panel">
          <div className="auth-form-wrapper">
            
            {view === 'forgot' ? (
              <>
                <div className="auth-header">
                  <h1>Reset Password</h1>
                  <p>Enter your email and we'll send you a link to reset your password.</p>
                </div>

                <form onSubmit={handleForgotSubmit} className="auth-form">
                  <div className="form-group" style={{ marginBottom: '24px' }}>
                    <label className="input-label">Email Address</label>
                    <div className="input-wrapper">
                      <Mail size={16} className="input-icon" />
                      <input
                        type="email"
                        className="input input-with-icon"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <button type="submit" className={`btn btn-primary w-full btn-lg ${loading ? 'loading' : ''}`} disabled={loading}>
                    {loading ? (
                      <><span className="spinner"></span> Sending Link...</>
                    ) : (
                      <>Send Reset Link</>
                    )}
                  </button>
                </form>

                <div className="auth-divider" style={{ marginTop: '24px' }}>
                  <span>Remembered your password?</span>
                </div>

                <button
                  type="button"
                  className="btn btn-secondary w-full"
                  onClick={() => setView('login')}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                >
                  Back to Sign In
                </button>
              </>
            ) : (
              <>
                <div className="auth-header">
                  <h1>Sign In</h1>
                  <p>Don't have an account? <Link to="/register">Create one free</Link></p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                  <div className="form-group">
                    <label className="input-label">Email Address</label>
                    <div className="input-wrapper">
                      <Mail size={16} className="input-icon" />
                      <input
                        type="email"
                        className={`input input-with-icon ${error ? 'border-neon-pink' : ''}`}
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (error) setError(null);
                        }}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <label className="input-label" style={{ marginBottom: 0 }}>Password</label>
                      <button 
                        type="button" 
                        onClick={() => setView('forgot')}
                        style={{ background: 'none', border: 'none', color: '#a855f7', fontSize: '0.75rem', fontWeight: '500', cursor: 'pointer', outline: 'none', padding: 0 }}
                      >
                        Forgot Password?
                      </button>
                    </div>
                    <div className="input-wrapper">
                      <Lock size={16} className="input-icon" />
                      <input
                        type={showPw ? 'text' : 'password'}
                        className={`input input-with-icon input-with-action ${error ? 'border-neon-pink' : ''}`}
                        placeholder="••••••••"
                        value={form.password}
                        onChange={(e) => {
                          setForm({ ...form, password: e.target.value });
                          if (error) setError(null);
                        }}
                      />
                      <button type="button" className="input-action-btn" onClick={() => setShowPw(!showPw)}>
                        {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {error && (
                      <div style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '500' }}>
                        ⚠️ {error}
                      </div>
                    )}
                  </div>

                  <button type="submit" className={`btn btn-primary w-full btn-lg ${loading ? 'loading' : ''}`} disabled={loading}>
                    {loading ? (
                      <><span className="spinner"></span> Signing in...</>
                    ) : (
                      <><Sparkles size={18} /> Sign In</>
                    )}
                  </button>
                </form>
              </>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
