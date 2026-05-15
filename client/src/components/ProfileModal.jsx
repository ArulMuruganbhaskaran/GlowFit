import React, { useState } from 'react';
import { X, Save, User as UserIcon } from 'lucide-react';
import { useStore } from '../store/useStore';
import api from '../services/api';
import toast from 'react-hot-toast';
import '../styles/ProfileModal.css';

export default function ProfileModal({ isOpen, onClose }) {
  const { user, profile, setUser, setProfile } = useStore();
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    gender: profile?.gender || 'female',
    skinTone: profile?.skinTone || 'medium',
    skinType: profile?.skinType || 'combination',
    bodyType: profile?.bodyType || 'average',
    height: profile?.height || 165,
    weight: profile?.weight || 60,
    lifestyle: profile?.lifestyle || 'casual',
  });
  
  const [saving, setSaving] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
        ...prev, 
        [name]: name === 'height' || name === 'weight' ? Number(value) : value 
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await api.updateProfile(formData);
      if (res?.user) {
         setUser(res.user);
         setProfile({
            skinTone: res.user.skinTone,
            skinType: res.user.skinType,
            bodyType: res.user.bodyType,
            height: res.user.height,
            weight: res.user.weight,
            gender: res.user.gender,
            lifestyle: res.user.lifestyle,
         });
         toast.success('Profile updated successfully! ✨');
         onClose();
      } else {
         toast.success('Profile updated locally (offline mode)');
         // Fallback local update if API is unreachable
         setProfile({
            skinTone: formData.skinTone,
            skinType: formData.skinType,
            bodyType: formData.bodyType,
            height: formData.height,
            weight: formData.weight,
            gender: formData.gender,
            lifestyle: formData.lifestyle,
         });
         setUser({ ...user, name: formData.name });
         onClose();
      }
    } catch (err) {
      toast.error(err.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content glass" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="flex items-center gap-2">
            <UserIcon className="text-purple" size={20} />
            <h3 style={{ margin: 0 }}>Edit Profile</h3>
          </div>
          <button className="modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        
        <form onSubmit={handleSubmit} className="modal-body">
          <div className="grid-2 mb-6" style={{ gap: '16px' }}>
            <div>
              <label className="input-label">Full Name</label>
              <input 
                type="text" name="name" 
                value={formData.name} onChange={handleChange} 
                className="input" required 
              />
            </div>
            <div>
              <label className="input-label">Gender</label>
              <select name="gender" value={formData.gender} onChange={handleChange} className="input">
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <h4 className="mb-4" style={{ color: 'var(--neon-cyan)' }}>Body & Skin Metrics</h4>
          <div className="grid-2 mb-6" style={{ gap: '16px' }}>
            <div>
              <label className="input-label">Skin Tone</label>
              <select name="skinTone" value={formData.skinTone} onChange={handleChange} className="input">
                <option value="fair">Fair</option>
                <option value="light">Light</option>
                <option value="medium">Medium</option>
                <option value="tan">Tan</option>
                <option value="deep">Deep</option>
              </select>
            </div>
            <div>
              <label className="input-label">Skin Type</label>
              <select name="skinType" value={formData.skinType} onChange={handleChange} className="input">
                <option value="normal">Normal</option>
                <option value="dry">Dry</option>
                <option value="oily">Oily</option>
                <option value="combination">Combination</option>
                <option value="sensitive">Sensitive</option>
              </select>
            </div>
            <div>
              <label className="input-label">Body Type</label>
              <select name="bodyType" value={formData.bodyType} onChange={handleChange} className="input">
                <option value="slim">Slim</option>
                <option value="average">Average</option>
                <option value="athletic">Athletic</option>
                <option value="curvy">Curvy</option>
                <option value="plus">Plus Size</option>
              </select>
            </div>
            <div>
              <label className="input-label">Lifestyle</label>
              <select name="lifestyle" value={formData.lifestyle} onChange={handleChange} className="input">
                <option value="casual">Casual</option>
                <option value="active">Active/Sporty</option>
                <option value="professional">Professional</option>
                <option value="trendy">Trendy/Fashion-forward</option>
              </select>
            </div>
            <div>
              <label className="input-label">Height (cm)</label>
              <input 
                type="number" name="height" 
                value={formData.height} onChange={handleChange} 
                className="input" min="100" max="250" 
              />
            </div>
            <div>
              <label className="input-label">Weight (kg)</label>
              <input 
                type="number" name="weight" 
                value={formData.weight} onChange={handleChange} 
                className="input" min="30" max="200" 
              />
            </div>
          </div>

          <div className="flex justify-between items-center mt-6">
            <span className="text-muted text-sm">Updates AI recommendations globally</span>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              <Save size={16} />
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
