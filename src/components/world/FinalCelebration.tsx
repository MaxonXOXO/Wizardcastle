import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { FloatingCandles } from '../entities/FloatingCandles';
import { useGameStore } from '../../state/useGameStore';
import { soundManager } from '../../audio/SpatialAudioManager';

export const FinalCelebration: React.FC = () => {
  const cakeRef = useRef<THREE.Group>(null);
  const lanternsRef = useRef<THREE.Group>(null);

  const candlesBlownOut = useGameStore((state) => state.candlesBlownOut);
  const setActiveModal = useGameStore((state) => state.setActiveModal);

  useEffect(() => {
    soundManager.playMagicChime();
    // Auto-open handwritten birthday letter when entering
    setTimeout(() => {
      setActiveModal('LETTER');
    }, 1500);
  }, [setActiveModal]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (cakeRef.current) {
      cakeRef.current.position.y = 1.2 + Math.sin(t * 2) * 0.1;
    }
    if (lanternsRef.current && !candlesBlownOut) {
      lanternsRef.current.children.forEach((child) => {
        child.position.y += 0.015;
        if (child.position.y > 18) child.position.y = 2;
      });
    }
  });

  return (
    <group position={[0, 80, 0]}>
      {/* Warm Golden Marble Sanctuary Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <circleGeometry args={[18, 32]} />
        <meshStandardMaterial color="#29180c" roughness={0.3} metalness={0.4} />
      </mesh>

      {/* Thousands of Floating Candles */}
      <FloatingCandles count={60} center={[0, 6, 0]} radius={14} />

      {/* Center Table with Tiered Birthday Cake */}
      <group
        ref={cakeRef}
        position={[0, 1.2, 0]}
        onClick={() => setActiveModal('LETTER')}
        userData={{ isInteractable: true, prompt: 'Approach Birthday Cake & Letter' }}
      >
        {/* Ornate Velvet Table */}
        <mesh position={[0, -0.6, 0]}>
          <cylinderGeometry args={[1.8, 1.8, 1.2, 24]} />
          <meshStandardMaterial color="#881337" roughness={0.6} />
        </mesh>

        {/* Tier 1 Cake */}
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[1.2, 1.2, 0.4, 24]} />
          <meshStandardMaterial color="#fef08a" roughness={0.3} />
        </mesh>

        {/* Tier 2 Cake */}
        <mesh position={[0, 0.55, 0]}>
          <cylinderGeometry args={[0.8, 0.8, 0.35, 24]} />
          <meshStandardMaterial color="#f472b6" roughness={0.3} />
        </mesh>

        {/* Birthday Candles on Cake Top */}
        {!candlesBlownOut &&
          [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((angle, i) => {
            const x = Math.cos(angle) * 0.4;
            const z = Math.sin(angle) * 0.4;
            return (
              <group key={i} position={[x, 0.85, z]}>
                <mesh>
                  <cylinderGeometry args={[0.03, 0.03, 0.25, 8]} />
                  <meshStandardMaterial color="#ffffff" />
                </mesh>
                <mesh position={[0, 0.16, 0]}>
                  <sphereGeometry args={[0.05, 8, 8]} />
                  <meshBasicMaterial color="#ffaa00" />
                </mesh>
                <pointLight position={[0, 0.2, 0]} color="#ff9900" intensity={1.5} distance={3} />
              </group>
            );
          })}

        <pointLight position={[0, 1.5, 0]} color="#fbbf24" intensity={3.5} distance={10} />
      </group>

      {/* Floating Sky Lanterns soaring upward */}
      <group ref={lanternsRef}>
        {Array.from({ length: 25 }).map((_, i) => {
          const x = (Math.random() - 0.5) * 24;
          const y = 2 + Math.random() * 14;
          const z = (Math.random() - 0.5) * 24;
          return (
            <group key={i} position={[x, y, z]}>
              <mesh>
                <cylinderGeometry args={[0.25, 0.2, 0.5, 8]} />
                <meshBasicMaterial color="#ff8800" />
              </mesh>
              <pointLight color="#ff8800" intensity={1.0} distance={4} />
            </group>
          );
        })}
      </group>
    </group>
  );
};
