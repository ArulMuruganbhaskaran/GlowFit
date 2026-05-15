import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Eye, EyeOff, Mail, Lock, User, ChevronRight, ChevronLeft, Accessibility } from 'lucide-react';
import { useStore } from '../store/useStore';
import toast from 'react-hot-toast';
import api from '../services/api';
import '../styles/Auth.css';

const steps = [
  { title: 'Account Info', icon: <User size={16} /> },
  { title: 'Body Profile', icon: <Accessibility size={16} /> },
  { title: 'Skin & Style', icon: <Sparkles size={16} /> },
];

const skinTones = [
  { id: 'fair', label: 'Fair', color: '#FDDBB4' },
  { id: 'light', label: 'Light', color: '#EBC9A0' },
  { id: 'medium', label: 'Medium', color: '#C8956C' },
  { id: 'olive', label: 'Olive', color: '#A67C52' },
  { id: 'tan', label: 'Tan', color: '#8D5524' },
  { id: 'deep', label: 'Deep', color: '#4A2312' },
];

export default function RegisterPage() {
  const navigate = useNavigate();
  const { setUser } = useStore();
  const [step, setStep] = useState(0);
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', password: '', gender: 'female',
    height: 165, weight: 60, bodyType: 'average',
    skinTone: 'medium', skinType: 'combination',
    lifestyle: 'casual',
  });

  const update = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const nextStep = () => {
    if (step === 0 && (!form.name || !form.email || !form.password)) {
      toast.error('Fill in all required fields'); return;
    }
    setStep((s) => Math.min(s + 1, 2));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Try backend first
      const data = await api.register(form);

      if (data) {
        // Backend success
        setUser(data.user, data.token);
        toast.success(data.message || `Welcome to Glow Fit, ${form.name}!`);
        navigate('/dashboard');
      } else {
        // Server offline — localStorage fallback
        const users = JSON.parse(localStorage.getItem('glowfit-users') || '[]');
        if (users.find((u) => u.email === form.email)) {
          toast.error('Email already registered'); setLoading(false); return;
        }
        const newUser = { ...form, id: Date.now(), createdAt: new Date().toISOString() };
        users.push(newUser);
        localStorage.setItem('glowfit-users', JSON.stringify(users));
        setUser(newUser, null);
        toast.success(`Welcome to Glow Fit, ${form.name}! (offline mode)`);
        navigate('/dashboard');
      }
    } catch (err) {
      toast.error(err.message || 'Registration failed. Please try again.');
    }

    setLoading(false);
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
            <h2>Create Your Unique Style Profile</h2>
            <p>A personalized experience built around you in just 3 steps.</p>

            {/* Step progress */}
            <div className="auth-steps-progress">
              {steps.map((s, i) => (
                <div key={i} className={`progress-step ${i <= step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
                  <div className="progress-step-icon">{i < step ? '✓' : s.icon}</div>
                  <div className="progress-step-label">{s.title}</div>
                  {i < steps.length - 1 && <div className="progress-line"></div>}
                </div>
              ))}
            </div>
          </div>
          <div className="auth-orb auth-orb-1"></div>
          <div className="auth-orb auth-orb-2"></div>
        </div>

        {/* Right Panel */}
        <div className="auth-form-panel">
          <div className="auth-form-wrapper">
            <div className="auth-header">
              <h1>{steps[step].icon} {steps[step].title}</h1>
              <p>Already have an account? <Link to="/login">Sign in</Link></p>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Step 1: Account */}
              {step === 0 && (
                <div className="form-step">
                  <div className="form-group">
                    <label className="input-label">Full Name</label>
                    <div className="input-wrapper">
                      <User size={16} className="input-icon" />
                      <input className="input input-with-icon" placeholder="Priya Sharma" value={form.name} onChange={(e) => update('name', e.target.value)} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="input-label">Email Address</label>
                    <div className="input-wrapper">
                      <Mail size={16} className="input-icon" />
                      <input type="email" className="input input-with-icon" placeholder="you@example.com" value={form.email} onChange={(e) => update('email', e.target.value)} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="input-label">Password</label>
                    <div className="input-wrapper">
                      <Lock size={16} className="input-icon" />
                      <input type={showPw ? 'text' : 'password'} className="input input-with-icon input-with-action" placeholder="Min. 8 characters" value={form.password} onChange={(e) => update('password', e.target.value)} />
                      <button type="button" className="input-action-btn" onClick={() => setShowPw(!showPw)}>
                        {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="input-label">Gender</label>
                    <div className="gender-options">
                      {['female', 'male', 'other'].map((g) => (
                        <button key={g} type="button" className={`gender-btn ${form.gender === g ? 'active' : ''}`} onClick={() => update('gender', g)}>
                          {g.charAt(0).toUpperCase() + g.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Body */}
              {step === 1 && (
                <div className="form-step">
                  <div className="form-row">
                    <div className="form-group">
                      <label className="input-label">Height (cm)</label>
                      <div className="slider-group">
                        <input type="range" min="140" max="220" value={form.height} onChange={(e) => update('height', +e.target.value)} className="range-slider" />
                        <span className="range-value">{form.height} cm</span>
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="input-label">Weight (kg)</label>
                      <div className="slider-group">
                        <input type="range" min="40" max="150" value={form.weight} onChange={(e) => update('weight', +e.target.value)} className="range-slider" />
                        <span className="range-value">{form.weight} kg</span>
                      </div>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="input-label">Body Type</label>
                    <div className="option-chips">
                      {['slim', 'average', 'athletic', 'curvy', 'plus'].map((t) => (
                        <button key={t} type="button" className={`chip ${form.bodyType === t ? 'active' : ''}`} onClick={() => update('bodyType', t)}>
                          {t.charAt(0).toUpperCase() + t.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="input-label">Lifestyle</label>
                    <div className="option-chips">
                      {['casual', 'professional', 'active', 'glamorous', 'minimalist'].map((l) => (
                        <button key={l} type="button" className={`chip ${form.lifestyle === l ? 'active' : ''}`} onClick={() => update('lifestyle', l)}>
                          {l.charAt(0).toUpperCase() + l.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Skin & Style */}
              {step === 2 && (
                <div className="form-step">
                  <div className="form-group">
                    <label className="input-label">Skin Tone</label>
                    <div className="skin-tone-grid">
                      {skinTones.map((tone) => (
                        <button key={tone.id} type="button" className={`skin-tone-btn ${form.skinTone === tone.id ? 'active' : ''}`} onClick={() => update('skinTone', tone.id)} title={tone.label}>
                          <div className="skin-tone-swatch" style={{ background: tone.color }}></div>
                          <span>{tone.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="input-label">Skin Type</label>
                    <div className="option-chips">
                      {['oily', 'dry', 'combination', 'sensitive', 'normal'].map((t) => (
                        <button key={t} type="button" className={`chip ${form.skinType === t ? 'active' : ''}`} onClick={() => update('skinType', t)}>
                          {t.charAt(0).toUpperCase() + t.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="form-nav">
                {step > 0 && (
                  <button type="button" className="btn btn-secondary" onClick={() => setStep((s) => s - 1)}>
                    <ChevronLeft size={16} /> Back
                  </button>
                )}
                {step < 2 ? (
                  <button type="button" className="btn btn-primary" style={{ marginLeft: 'auto' }} onClick={nextStep}>
                    Continue <ChevronRight size={16} />
                  </button>
                ) : (
                  <button type="submit" className={`btn btn-primary ${loading ? 'loading' : ''}`} style={{ marginLeft: 'auto' }} disabled={loading}>
                    {loading ? <><span className="spinner"></span> Creating...</> : <><Sparkles size={16} /> Create Account</>}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
