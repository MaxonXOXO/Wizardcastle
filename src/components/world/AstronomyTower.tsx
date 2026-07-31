import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { MemoryCrystal } from '../entities/MemoryCrystal';
import { FloatingCandles } from '../entities/FloatingCandles';
import { useGameStore } from '../../state/useGameStore';
import { soundManager } from '../../audio/SpatialAudioManager';

export const AstronomyTower: React.FC = () => {
  const setZone = useGameStore((state) => state.setZone);
  const setActiveNote = useGameStore((state) => state.setActiveNote);
  const solvePuzzle = useGameStore((state) => state.solvePuzzle);
  const memories = useGameStore((state) => state.memories);

  const telescopeRef = useRef<THREE.Group>(null);
  const starfieldRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (starfieldRef.current) {
      starfieldRef.current.rotation.y = state.clock.getElapsedTime() * 0.02;
    }
  });

  const handleTelescopeClick = () => {
    solvePuzzle('starArranged', true);
    soundManager.playMagicChime();
    setActiveNote({
      title: 'Celestial Stargazer Telescope',
      text: 'You gazed through the giant golden lens. The starry constellations shifted in deep space, aligning into a glowing birthday greeting across the heavens!',
    });
  };

  const handleMagicMirrorClick = () => {
    soundManager.playMagicChime();
    setActiveNote({
      title: 'The Enchanted Magic Mirror',
      text: '"You came this far... Someone special has been waiting for you in the Grand Finale Chamber below!"',
    });
  };

  return (
    <group position={[0, 40, 0]}>
      {/* High Observatory Circular Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <cylinderGeometry args={[14, 14, 0.4, 32]} />
        <meshStandardMaterial color="#1e1b4b" roughness={0.4} metalness={0.3} />
      </mesh>

      {/* Panoramic Starlight Ring Wall */}
      <mesh position={[0, 4, 0]}>
        <cylinderGeometry args={[14, 14, 8, 32, 1, true]} />
        <meshStandardMaterial color="#0f172a" roughness={0.9} side={THREE.DoubleSide} />
      </mesh>

      {/* Rotating Celestial Starfield */}
      <group ref={starfieldRef}>
        {Array.from({ length: 100 }).map((_, i) => (
          <mesh
            key={i}
            position={[
              (Math.random() - 0.5) * 30,
              4 + Math.random() * 6,
              (Math.random() - 0.5) * 30,
            ]}
          >
            <sphereGeometry args={[0.08, 8, 8]} />
            <meshBasicMaterial color="#e0e7ff" />
          </mesh>
        ))}
      </group>

      <FloatingCandles count={30} center={[0, 6, 0]} radius={10} />

      {/* Giant Golden Observatory Telescope */}
      <group
        ref={telescopeRef}
        position={[0, 1.5, -6]}
        rotation={[-0.4, 0, 0]}
        onClick={handleTelescopeClick}
        userData={{ isInteractable: true, prompt: 'Gaze through Telescope Lens' }}
      >
        {/* Telescope Barrel */}
        <mesh position={[0, 1.2, 0]}>
          <cylinderGeometry args={[0.3, 0.45, 3.5, 16]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Tripod Base */}
        <mesh position={[0, 0, 0]}>
          <coneGeometry args={[1.2, 2.2, 4]} />
          <meshStandardMaterial color="#271d15" roughness={0.6} />
        </mesh>
        <pointLight position={[0, 2, 0]} color="#a5b4fc" intensity={2.0} distance={8} />
      </group>

      {/* The Enchanted Magic Mirror */}
      <group
        position={[-7, 2, 0]}
        rotation={[0, Math.PI / 2, 0]}
        onClick={handleMagicMirrorClick}
        userData={{ isInteractable: true, prompt: 'Look into Magic Mirror' }}
      >
        <mesh>
          <boxGeometry args={[2.5, 4, 0.15]} />
          <meshStandardMaterial color="#c084fc" metalness={0.9} roughness={0.1} />
        </mesh>
        <pointLight position={[0, 0, 0.5]} color="#c084fc" intensity={2} distance={5} />
      </group>

      {/* Memory Crystal 3 (Celestial Stardust Nebula) */}
      {memories[2] && <MemoryCrystal memory={memories[2]} position={[6, 2, 0]} />}

      {/* Grand Arch Door to Final Birthday Chamber */}
      <group
        position={[0, 2, 13.5]}
        onClick={() => {
          soundManager.playDoorOpen();
          setZone('FINAL_CELEBRATION');
        }}
        userData={{ isInteractable: true, prompt: 'Enter Grand Birthday Chamber' }}
      >
        <mesh>
          <boxGeometry args={[3.5, 4.5, 0.3]} />
          <meshStandardMaterial color="#d97706" metalness={0.8} />
        </mesh>
        <pointLight position={[0, 0, -1]} color="#fbbf24" intensity={3.5} distance={10} />
      </group>
    </group>
  );
};
