import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore } from '../../state/useGameStore';
import { soundManager } from '../../audio/SpatialAudioManager';

export const MemoryRealms: React.FC = () => {
  const activeMemoryRealm = useGameStore((state) => state.activeMemoryRealm);
  const exitMemoryRealm = useGameStore((state) => state.exitMemoryRealm);
  const frameRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (frameRef.current) {
      const t = state.clock.getElapsedTime();
      frameRef.current.position.y = 2 + Math.sin(t * 1.5) * 0.2;
      frameRef.current.rotation.y = Math.sin(t * 0.5) * 0.1;
    }
  });

  if (!activeMemoryRealm) return null;

  const themeColors = {
    beach: { bg: '#d97706', ambient: '#fef08a', water: '#0284c7' },
    meadow: { bg: '#047857', ambient: '#a7f3d0', water: '#065f46' },
    nebula: { bg: '#6b21a8', ambient: '#e9d5ff', water: '#3b0764' },
  };

  const currentTheme = themeColors[activeMemoryRealm.theme];

  return (
    <group position={[0, 100, 0]}>
      {/* Dreamy Infinity Ground Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color={currentTheme.water} roughness={0.1} metalness={0.8} />
      </mesh>

      {/* Atmospheric Lighting */}
      <ambientLight intensity={1.2} color={currentTheme.ambient} />
      <pointLight position={[0, 10, 0]} color={currentTheme.bg} intensity={4.0} distance={40} />

      {/* Floating Animated Memory Photo Frame */}
      <group ref={frameRef} position={[0, 2.5, -4]}>
        {/* Ornate Gold Border */}
        <mesh>
          <boxGeometry args={[4.2, 3.2, 0.1]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Shimmering Canvas Inner */}
        <mesh position={[0, 0, 0.08]}>
          <planeGeometry args={[3.8, 2.8]} />
          <meshStandardMaterial
            color={currentTheme.bg}
            emissive={currentTheme.bg}
            emissiveIntensity={0.5}
          />
        </mesh>
      </group>

      {/* Return Crystal (Exits Memory Realm back to castle) */}
      <group
        position={[0, 1.6, 2]}
        onClick={() => {
          soundManager.playMagicChime();
          exitMemoryRealm();
        }}
        userData={{ isInteractable: true, prompt: 'Touch Portal to Return to Castle' }}
      >
        <mesh position={[0, 0, 0]}>
          <octahedronGeometry args={[0.6, 0]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        <pointLight color="#ffffff" intensity={2} distance={6} />
      </group>

      {/* Floating Stardust Particles */}
      {Array.from({ length: 50 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.5) * 40,
            Math.random() * 8,
            (Math.random() - 0.5) * 40,
          ]}
        >
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshBasicMaterial color={currentTheme.ambient} />
        </mesh>
      ))}
    </group>
  );
};
