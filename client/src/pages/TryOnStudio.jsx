import React, { useState, useRef, useEffect, Suspense } from 'react';
import { Sparkles, Mic } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Box, Cylinder, Torus } from '@react-three/drei';
import { useStore } from '../store/useStore';
import toast from 'react-hot-toast';
import api from '../services/api';
import '../styles/TryOnStudio.css';

// 3D Avatar components
function AvatarBody({ color, outfit, height, weight }) {
  const meshRef = useRef();
  const scale = Math.max(0.7, Math.min(1.3, weight / 65));
  const h = Math.max(0.85, Math.min(1.15, height / 170));

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.08;
    }
  });

  return (
    <group ref={meshRef} scale={[1, h, 1]}>
      {/* Head */}
      <Sphere args={[0.35, 32, 32]} position={[0, 2.1, 0]}>
        <meshStandardMaterial color="#C8956C" roughness={0.6} metalness={0.1} />
      </Sphere>
      {/* Hair */}
      <Sphere args={[0.37, 32, 16]} position={[0, 2.28, 0]}>
        <meshStandardMaterial color="#2D1B0E" roughness={0.9} />
      </Sphere>

      {/* Neck */}
      <Cylinder args={[0.12, 0.14, 0.3, 16]} position={[0, 1.73, 0]}>
        <meshStandardMaterial color="#C8956C" roughness={0.6} />
      </Cylinder>

      {/* Torso (outfit colored) */}
      <Box args={[0.8 * scale, 1.1, 0.4 * scale]} position={[0, 1.0, 0]}>
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.1} />
      </Box>

      {/* Outfit Specific Geometry */}
      
      {/* 0: Casual Tee (Adding a simple collar) */}
      {outfit === 0 && (
        <mesh position={[0, 1.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.18, 0.04, 16, 32]} />
          <meshStandardMaterial color="#ffffff" roughness={0.8} />
        </mesh>
      )}

      {/* 1: Party Dress (Skirt) */}
      {outfit === 1 && (
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.3, 0.65 * scale, 0.8, 16]} />
          <meshStandardMaterial color={color} roughness={0.6} side={2} />
        </mesh>
      )}

      {/* 2: Business Suit */}
      {outfit === 2 && (
        <>
          <Box args={[0.9 * scale, 1.15, 0.45 * scale]} position={[0, 1.0, 0]}>
            <meshStandardMaterial color={color} roughness={0.8} />
          </Box>
          <mesh position={[0, 1.25, 0.23 * scale]}>
            <boxGeometry args={[0.15, 0.45, 0.05]} />
            <meshStandardMaterial color="#ffffff" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.2, 0.26 * scale]}>
            <boxGeometry args={[0.05, 0.35, 0.05]} />
            <meshStandardMaterial color="#ef4444" roughness={0.9} />
          </mesh>
        </>
      )}

      {/* 3: Sports Wear (Headband & Shorts) */}
      {outfit === 3 && (
        <>
          <mesh position={[0, 2.37, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.33, 0.04, 16, 32]} />
            <meshStandardMaterial color={color} roughness={0.9} />
          </mesh>
          <Cylinder args={[0.22 * scale, 0.21 * scale, 0.5, 16]} position={[-0.22, 0.2, 0]}>
            <meshStandardMaterial color={color} roughness={0.7} />
          </Cylinder>
          <Cylinder args={[0.22 * scale, 0.21 * scale, 0.5, 16]} position={[0.22, 0.2, 0]}>
            <meshStandardMaterial color={color} roughness={0.7} />
          </Cylinder>
        </>
      )}

      {/* 4: Traditional (Lehenga / Saree Drape) */}
      {outfit === 4 && (
        <>
          {/* Flowing Lehenga Skirt */}
          <mesh position={[0, -0.15, 0]}>
            <cylinderGeometry args={[0.35 * scale, 0.75 * scale, 1.2, 32]} />
            <meshStandardMaterial color={color} roughness={0.7} side={2} />
          </mesh>
          {/* Dupatta / Pallu (Golden Sash) */}
          <Box args={[0.3 * scale, 1.35, 0.5 * scale]} position={[0.25 * scale, 0.85, 0.05]} rotation={[0, 0, 0.4]}>
            <meshStandardMaterial color="#f59e0b" roughness={0.6} metalness={0.3} />
          </Box>
        </>
      )}

      {/* Arms Base */}
      <Cylinder args={[0.13, 0.11, 1.1, 16]} position={[-0.55 * scale, 0.95, 0]} rotation={[0, 0, 0.2]}>
        <meshStandardMaterial color={(outfit === 2 || outfit === 4) ? color : '#C8956C'} roughness={0.5} />
      </Cylinder>
      <Cylinder args={[0.13, 0.11, 1.1, 16]} position={[0.55 * scale, 0.95, 0]} rotation={[0, 0, -0.2]}>
        <meshStandardMaterial color={(outfit === 2 || outfit === 4) ? color : '#C8956C'} roughness={0.5} />
      </Cylinder>

      {/* Short Sleeves (T-Shirt & Sports) */}
      {(outfit === 0 || outfit === 3) && (
        <>
          <Cylinder args={[0.14, 0.13, 0.4, 16]} position={[-0.49 * scale, 1.3, 0]} rotation={[0, 0, 0.2]}>
            <meshStandardMaterial color={color} roughness={0.5} />
          </Cylinder>
          <Cylinder args={[0.14, 0.13, 0.4, 16]} position={[0.49 * scale, 1.3, 0]} rotation={[0, 0, -0.2]}>
            <meshStandardMaterial color={color} roughness={0.5} />
          </Cylinder>
        </>
      )}

      {/* Hands */}
      <Sphere args={[0.11, 16, 16]} position={[-0.7 * scale, 0.38, 0]}>
        <meshStandardMaterial color="#C8956C" roughness={0.6} />
      </Sphere>
      <Sphere args={[0.11, 16, 16]} position={[0.7 * scale, 0.38, 0]}>
        <meshStandardMaterial color="#C8956C" roughness={0.6} />
      </Sphere>

      {/* Legs */}
      <Cylinder args={[0.2 * scale, 0.18 * scale, 1.2, 16]} position={[-0.22, -0.15, 0]}>
        <meshStandardMaterial color={(outfit === 1 || outfit === 4) ? '#C8956C' : (outfit > 1 ? '#1e3a5f' : '#374151')} roughness={0.7} />
      </Cylinder>
      <Cylinder args={[0.2 * scale, 0.18 * scale, 1.2, 16]} position={[0.22, -0.15, 0]}>
        <meshStandardMaterial color={(outfit === 1 || outfit === 4) ? '#C8956C' : (outfit > 1 ? '#1e3a5f' : '#374151')} roughness={0.7} />
      </Cylinder>

      {/* Feet */}
      <Box args={[0.25 * scale, 0.12, 0.45]} position={[-0.22, -0.82, 0.08]}>
        <meshStandardMaterial color="#1a1a2e" roughness={0.9} />
      </Box>
      <Box args={[0.25 * scale, 0.12, 0.45]} position={[0.22, -0.82, 0.08]}>
        <meshStandardMaterial color="#1a1a2e" roughness={0.9} />
      </Box>
    </group>
  );
}

function FloatingCloth({ index, color }) {
  const meshRef = useRef();
  const angle = (index / 5) * Math.PI * 2;

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const r = 2.2;
    meshRef.current.position.x = Math.cos(t * 0.4 + angle) * r;
    meshRef.current.position.z = Math.sin(t * 0.4 + angle) * r;
    meshRef.current.position.y = Math.sin(t * 0.8 + index) * 0.4;
    meshRef.current.rotation.y = -t * 0.5 + angle;
  });

  return (
    <group ref={meshRef}>
      <Box args={[0.3, 0.4, 0.02]}>
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.4} transparent opacity={0.85} />
      </Box>
    </group>
  );
}

function Scene({ color, outfit, height, weight }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 10, 5]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-3, 3, 3]} intensity={0.8} color="#a855f7" />
      <pointLight position={[3, 3, -3]} intensity={0.8} color="#06b6d4" />
      <pointLight position={[0, -2, 0]} intensity={0.4} color="#ec4899" />

      <AvatarBody color={color} outfit={outfit} height={height} weight={weight} />

      {[...Array(5)].map((_, i) => (
        <FloatingCloth key={i} index={i} color={['#a855f7', '#06b6d4', '#ec4899', '#f59e0b', '#10b981'][i]} />
      ))}

      {/* Ground glow */}
      <Torus args={[1.5, 0.02, 8, 64]} position={[0, -0.9, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.6} />
      </Torus>
    </>
  );
}

const outfitOptions = [
  { name: 'Casual Tee', color: '#6366f1' },
  { name: 'Party Dress', color: '#ec4899' },
  { name: 'Business Suit', color: '#1e3a5f' },
  { name: 'Sports Wear', color: '#10b981' },
  { name: 'Traditional', color: '#f59e0b' },
];

export default function TryOnStudio() {
  const { avatarConfig, setAvatarConfig, addHistory } = useStore();
  const [listening, setListening] = useState(false);
  const [sharing, setSharing] = useState(false);

  const handleShare = async () => {
    setSharing(true);
    try {
      const currentOutfit = outfitOptions[avatarConfig.outfit || 0];
      const res = await api.createShare({
        avatarConfig,
        outfitName: currentOutfit.name
      });
      navigator.clipboard.writeText(res.shareUrl);
      toast.success(
        <div>
          <b>Shareable link created!</b>
          <p style={{fontSize:'0.8rem',marginTop:4}}>Copied to clipboard: {res.shareUrl}</p>
        </div>,
        { duration: 6000 }
      );
    } catch (err) {
      toast.error('Failed to create share link. Please try again.');
    } finally {
      setSharing(false);
    }
  };

  const handleVoiceCommand = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast.error('Voice not supported in your browser'); return;
    }
    const recog = new SpeechRecognition();
    recog.start();
    setListening(true);

    recog.onresult = (e) => {
      const t = e.results[0][0].transcript.toLowerCase();
      setListening(false);

      if (t.includes('party')) { setAvatarConfig({ outfit: 1 }); toast('Switched to Party Dress!'); }
      else if (t.includes('suit') || t.includes('office') || t.includes('business')) { setAvatarConfig({ outfit: 2 }); toast('Switched to Business Suit!'); }
      else if (t.includes('sport') || t.includes('gym')) { setAvatarConfig({ outfit: 3 }); toast('Switched to Sportswear!'); }
      else if (t.includes('traditional') || t.includes('ethnic')) { setAvatarConfig({ outfit: 4 }); toast('Switched to Traditional!'); }
      else if (t.includes('casual')) { setAvatarConfig({ outfit: 0 }); toast('Switched to Casual!'); }
      else if (t.includes('black')) { setAvatarConfig({ color: '#1a1a2e' }); toast('Changed to Black!'); }
      else if (t.includes('red')) { setAvatarConfig({ color: '#ef4444' }); toast('Changed to Red!'); }
      else if (t.includes('blue')) { setAvatarConfig({ color: '#3b82f6' }); toast('Changed to Blue!'); }
      else { toast(`Heard: "${t}" — try "change to black shirt" or "switch to party dress"`); }
    };
    recog.onerror = () => setListening(false);
    recog.onend = () => setListening(false);
  };

  const currentOutfit = outfitOptions[avatarConfig.outfit || 0];

  return (
    <div className="tryon-page">
      <div className="container" style={{ paddingTop: 100, paddingBottom: 40 }}>
        <div className="tryon-layout">
          {/* Controls Panel */}
          <div className="tryon-controls reveal">
            <div className="controls-header">
              <h2>Virtual Try-On</h2>
              <p className="text-muted">Customize your avatar</p>
            </div>

            {/* Outfit Selector */}
            <div className="control-group">
              <label className="control-label">Select Outfit</label>
              <div className="outfit-grid">
                {outfitOptions.map((opt, i) => (
                  <button
                    key={i}
                    className={`outfit-btn ${(avatarConfig.outfit || 0) === i ? 'active' : ''}`}
                    onClick={() => {
                      setAvatarConfig({ outfit: i, color: opt.color });
                      addHistory({ type: 'tryon', name: opt.name, emoji: opt.emoji });
                    }}
                  >
                    <div className="outfit-emoji">{opt.emoji}</div>
                    <div className="outfit-name">{opt.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Color Picker */}
            <div className="control-group">
              <label className="control-label">Outfit Color</label>
              <div className="color-picker-row">
                {['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#8b5cf6', '#1a1a2e'].map((c) => (
                  <button
                    key={c}
                    className={`color-dot ${avatarConfig.color === c ? 'active' : ''}`}
                    style={{ background: c }}
                    onClick={() => setAvatarConfig({ color: c })}
                  />
                ))}
                <input
                  type="color"
                  className="custom-color-input"
                  value={avatarConfig.color || '#6366f1'}
                  onChange={(e) => setAvatarConfig({ color: e.target.value })}
                  title="Custom color"
                />
              </div>
            </div>

            {/* Height */}
            <div className="control-group">
              <label className="control-label">Height: {avatarConfig.height || 170} cm</label>
              <input
                type="range" min="140" max="200"
                value={avatarConfig.height || 170}
                onChange={(e) => setAvatarConfig({ height: +e.target.value })}
                className="range-slider"
              />
            </div>

            {/* Weight */}
            <div className="control-group">
              <label className="control-label">Weight: {avatarConfig.weight || 65} kg</label>
              <input
                type="range" min="40" max="130"
                value={avatarConfig.weight || 65}
                onChange={(e) => setAvatarConfig({ weight: +e.target.value })}
                className="range-slider"
              />
            </div>

            {/* Voice Command */}
            <button
              className={`voice-tryon-btn ${listening ? 'listening' : ''}`}
              onClick={handleVoiceCommand}
            >
              <span className={`mic-icon ${listening ? 'pulsing' : ''}`}><Mic size={18} /></span>
              {listening ? 'Listening for command...' : 'Voice Command'}
            </button>

            <div className="voice-examples">
              <p>Try saying:</p>
              <ul>
                <li>"Change to black shirt"</li>
                <li>"Switch to party dress"</li>
                <li>"Show business suit"</li>
              </ul>
            </div>

            {/* Current outfit info */}
            <div className="current-outfit-info glass">
              <div>
                <div className="control-label">Currently Wearing</div>
                <div style={{ fontWeight: 700 }}>{currentOutfit.name}</div>
              </div>
              <div className="current-color-dot" style={{ background: avatarConfig.color || currentOutfit.color }}></div>
            </div>

            {/* Share Button */}
            <button 
              className={`btn btn-primary w-full ${sharing ? 'loading' : ''}`} 
              onClick={handleShare}
              disabled={sharing}
              style={{ marginTop: '16px', display: 'flex', gap: '8px', justifyContent: 'center' }}
            >
              {sharing ? (
                <><span className="spinner" style={{width: 14, height: 14}}></span> Generating Link...</>
              ) : (
                <><Sparkles size={16} /> Share This Look</>
              )}
            </button>
          </div>

          {/* 3D Canvas */}
          <div className="tryon-canvas-wrapper reveal">
            <div className="canvas-label">
              <span> Drag to rotate • Scroll to zoom</span>
            </div>
            <Canvas
              camera={{ position: [0, 0.5, 4.5], fov: 50 }}
              style={{ width: '100%', height: '100%', borderRadius: 24 }}
            >
              <Scene
                color={avatarConfig.color || '#6366f1'}
                outfit={avatarConfig.outfit || 0}
                height={avatarConfig.height || 170}
                weight={avatarConfig.weight || 65}
              />
              <OrbitControls
                enablePan={false}
                minDistance={2.5}
                maxDistance={8}
                minPolarAngle={Math.PI / 6}
                maxPolarAngle={Math.PI * 0.75}
              />
            </Canvas>
          </div>
        </div>
      </div>
    </div>
  );
}
