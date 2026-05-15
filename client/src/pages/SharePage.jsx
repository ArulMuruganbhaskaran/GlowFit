import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Box, Cylinder, Torus } from '@react-three/drei';
import { Sparkles, ArrowLeft } from 'lucide-react';
import api from '../services/api';

// Reused 3D components from TryOnStudio for read-only view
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
      <Sphere args={[0.35, 32, 32]} position={[0, 2.1, 0]}>
        <meshStandardMaterial color="#C8956C" roughness={0.6} metalness={0.1} />
      </Sphere>
      <Sphere args={[0.37, 32, 16]} position={[0, 2.28, 0]}>
        <meshStandardMaterial color="#2D1B0E" roughness={0.9} />
      </Sphere>
      <Cylinder args={[0.12, 0.14, 0.3, 16]} position={[0, 1.73, 0]}>
        <meshStandardMaterial color="#C8956C" roughness={0.6} />
      </Cylinder>
      <Box args={[0.8 * scale, 1.1, 0.4 * scale]} position={[0, 1.0, 0]}>
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.1} />
      </Box>

      {outfit === 0 && (
        <mesh position={[0, 1.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.18, 0.04, 16, 32]} />
          <meshStandardMaterial color="#ffffff" roughness={0.8} />
        </mesh>
      )}
      {outfit === 1 && (
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.3, 0.65 * scale, 0.8, 16]} />
          <meshStandardMaterial color={color} roughness={0.6} side={2} />
        </mesh>
      )}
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
      {outfit === 4 && (
        <>
          <mesh position={[0, -0.15, 0]}>
            <cylinderGeometry args={[0.35 * scale, 0.75 * scale, 1.2, 32]} />
            <meshStandardMaterial color={color} roughness={0.7} side={2} />
          </mesh>
          <Box args={[0.3 * scale, 1.35, 0.5 * scale]} position={[0.25 * scale, 0.85, 0.05]} rotation={[0, 0, 0.4]}>
            <meshStandardMaterial color="#f59e0b" roughness={0.6} metalness={0.3} />
          </Box>
        </>
      )}

      <Cylinder args={[0.13, 0.11, 1.1, 16]} position={[-0.55 * scale, 0.95, 0]} rotation={[0, 0, 0.2]}>
        <meshStandardMaterial color={(outfit === 2 || outfit === 4) ? color : '#C8956C'} roughness={0.5} />
      </Cylinder>
      <Cylinder args={[0.13, 0.11, 1.1, 16]} position={[0.55 * scale, 0.95, 0]} rotation={[0, 0, -0.2]}>
        <meshStandardMaterial color={(outfit === 2 || outfit === 4) ? color : '#C8956C'} roughness={0.5} />
      </Cylinder>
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

      <Sphere args={[0.11, 16, 16]} position={[-0.7 * scale, 0.38, 0]}>
        <meshStandardMaterial color="#C8956C" roughness={0.6} />
      </Sphere>
      <Sphere args={[0.11, 16, 16]} position={[0.7 * scale, 0.38, 0]}>
        <meshStandardMaterial color="#C8956C" roughness={0.6} />
      </Sphere>

      <Cylinder args={[0.2 * scale, 0.18 * scale, 1.2, 16]} position={[-0.22, -0.15, 0]}>
        <meshStandardMaterial color={(outfit === 1 || outfit === 4) ? '#C8956C' : (outfit > 1 ? '#1e3a5f' : '#374151')} roughness={0.7} />
      </Cylinder>
      <Cylinder args={[0.2 * scale, 0.18 * scale, 1.2, 16]} position={[0.22, -0.15, 0]}>
        <meshStandardMaterial color={(outfit === 1 || outfit === 4) ? '#C8956C' : (outfit > 1 ? '#1e3a5f' : '#374151')} roughness={0.7} />
      </Cylinder>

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

      <Torus args={[1.5, 0.02, 8, 64]} position={[0, -0.9, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.6} />
      </Torus>
    </>
  );
}

export default function SharePage() {
  const { token } = useParams();
  const [shareData, setShareData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchShare = async () => {
      try {
        const data = await api.getShare(token);
        if (data && data.avatarConfig) {
          setShareData(data);
        } else {
          setError('Shared look not found.');
        }
      } catch (err) {
        setError('Failed to load shared look. Link might be expired.');
      } finally {
        setLoading(false);
      }
    };
    fetchShare();
  }, [token]);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (error || !shareData) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '20px' }}>
        <div className="glass" style={{ padding: '40px', textAlign: 'center', borderRadius: '24px' }}>
          <h2 style={{ marginBottom: '10px' }}>Link Not Found</h2>
          <p className="text-muted" style={{ marginBottom: '20px' }}>{error}</p>
          <Link to="/" className="btn btn-primary">Go to Home</Link>
        </div>
      </div>
    );
  }

  const conf = shareData.avatarConfig;

  return (
    <div style={{ minHeight: '100vh', paddingTop: '100px', display: 'flex', justifyContent: 'center' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        <div className="glass reveal" style={{ padding: '30px', borderRadius: '24px', width: '100%', maxWidth: '800px', textAlign: 'center', marginBottom: '30px' }}>
          <span className="eyebrow">Shared Look</span>
          <h1 style={{ margin: '10px 0' }}><span className="gradient-text">{shareData.outfitName}</span></h1>
          <p className="text-muted">
            Created by <b style={{color: 'var(--text-primary)'}}>{shareData.createdBy}</b>
          </p>
        </div>

        <div className="reveal glass" style={{ width: '100%', maxWidth: '800px', height: '60vh', borderRadius: '24px', overflow: 'hidden', position: 'relative' }}>
          <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 10 }}>
            <Link to="/tryon" className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
               <Sparkles size={16} /> Try it yourself
            </Link>
          </div>
          <div className="canvas-label" style={{ position: 'absolute', bottom: 20, width: '100%', textAlign: 'center', zIndex: 10, pointerEvents: 'none' }}>
            <span>Drag to rotate • Scroll to zoom</span>
          </div>
          <Canvas
            camera={{ position: [0, 0.5, 4.5], fov: 50 }}
            style={{ width: '100%', height: '100%', background: 'transparent' }}
          >
            <Scene
              color={conf.color || '#6366f1'}
              outfit={conf.outfit || 0}
              height={conf.height || 170}
              weight={conf.weight || 65}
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
  );
}
