import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { MemoryData } from '../../types/game';
import { useGameStore } from '../../state/useGameStore';
import { soundManager } from '../../audio/SpatialAudioManager';

interface MemoryCrystalProps {
  memory: MemoryData;
  position: [number, number, number];
}

export const MemoryCrystal: React.FC<MemoryCrystalProps> = ({ memory, position }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const enterMemoryRealm = useGameStore((state) => state.enterMemoryRealm);
  const unlockMemory = useGameStore((state) => state.unlockMemory);

  const colors = {
    beach: '#fbbf24',
    meadow: '#34d399',
    nebula: '#c084fc',
  };

  useEffect(() => {
    const handleInteract = () => {
      // Check distance from player if needed, or when event is fired
      unlockMemory(memory.id);
      soundManager.playMagicChime();
      enterMemoryRealm(memory);
    };

    const listener = () => handleInteract();
    window.addEventListener('player-interact', listener);
    return () => window.removeEventListener('player-interact', listener);
  }, [memory, enterMemoryRealm, unlockMemory]);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.8;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime() * 2) * 0.2;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x -= delta * 1.2;
      innerRef.current.rotation.z += delta * 1.5;
    }
  });

  return (
    <group position={position}>
      {/* Outer Shimmering Octahedron */}
      <mesh
        ref={meshRef}
        userData={{ isInteractable: true, prompt: `Touch Memory Crystal: ${memory.title}` }}
      >
        <octahedronGeometry args={[0.5, 0]} />
        <meshPhysicalMaterial
          color={colors[memory.theme]}
          emissive={colors[memory.theme]}
          emissiveIntensity={0.6}
          roughness={0.1}
          metalness={0.2}
          transmission={0.8}
          thickness={0.5}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Inner Rotating Core */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.25, 0]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* Radial Point Light */}
      <pointLight color={colors[memory.theme]} intensity={2.5} distance={6} decay={1.5} />
    </group>
  );
};
