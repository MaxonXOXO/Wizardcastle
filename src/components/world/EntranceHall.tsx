import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { FloatingCandles } from '../entities/FloatingCandles';
import { useGameStore } from '../../state/useGameStore';
import { soundManager } from '../../audio/SpatialAudioManager';

export const EntranceHall: React.FC = () => {
  const staircaseRef = useRef<THREE.Group>(null);
  const rotationAngle = useRef<number>(0);
  const setZone = useGameStore((state) => state.setZone);
  const setActiveNote = useGameStore((state) => state.setActiveNote);

  useEffect(() => {
    soundManager.playFireplaceCrackle();
  }, []);

  // Hogwarts Moving Staircase rotation every ~45 seconds using continuous smooth rotation phase
  useFrame((state, delta) => {
    if (staircaseRef.current) {
      const t = state.clock.getElapsedTime();
      // Periodically rotates every 45s
      const rotationStep = Math.floor(t / 15) % 4;
      const targetYaw = (rotationStep * Math.PI) / 2;
      rotationAngle.current = THREE.MathUtils.lerp(rotationAngle.current, targetYaw, delta * 1.5);
      staircaseRef.current.rotation.y = rotationAngle.current;
    }
  });

  const handleDoorClick = (zone: any) => {
    soundManager.playDoorOpen();
    setZone(zone);
  };

  return (
    <group position={[0, 0, 0]}>
      {/* Grand Hall Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#1e1b18" roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Red Velvet Carpet Runner */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <planeGeometry args={[4, 28]} />
        <meshStandardMaterial color="#881337" roughness={0.7} />
      </mesh>

      {/* 4-Floor Tall Walls */}
      {/* Back Wall */}
      <mesh position={[0, 8, -15]}>
        <boxGeometry args={[30, 16, 1]} />
        <meshStandardMaterial color="#292524" roughness={0.7} />
      </mesh>
      {/* Front Wall */}
      <mesh position={[0, 8, 15]}>
        <boxGeometry args={[30, 16, 1]} />
        <meshStandardMaterial color="#292524" roughness={0.7} />
      </mesh>
      {/* Left Wall */}
      <mesh position={[-15, 8, 0]}>
        <boxGeometry args={[1, 16, 30]} />
        <meshStandardMaterial color="#292524" roughness={0.7} />
      </mesh>
      {/* Right Wall */}
      <mesh position={[15, 8, 0]}>
        <boxGeometry args={[1, 16, 30]} />
        <meshStandardMaterial color="#292524" roughness={0.7} />
      </mesh>

      {/* Ceiling Dome */}
      <mesh position={[0, 16, 0]}>
        <boxGeometry args={[30, 1, 30]} />
        <meshStandardMaterial color="#0f172a" roughness={0.9} />
      </mesh>

      {/* Floating Candles Cluster */}
      <FloatingCandles count={40} center={[0, 8, 0]} radius={10} />

      {/* Grand Fireplace on Back Wall */}
      <group position={[0, 2, -14.3]}>
        {/* Fireplace Hearth Mantle */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[6, 4, 1.2]} />
          <meshStandardMaterial color="#1c1917" roughness={0.9} />
        </mesh>

        {/* Crackling Flame Light */}
        <pointLight position={[0, -0.5, 0.4]} color="#ff7700" intensity={3.5} distance={12} />

        {/* Glowing Ember Mesh */}
        <mesh position={[0, -0.8, 0.4]}>
          <boxGeometry args={[2.5, 0.4, 0.6]} />
          <meshBasicMaterial color="#ff4400" />
        </mesh>
      </group>

      {/* Rotating Hogwarts Moving Staircase */}
      <group ref={staircaseRef} position={[0, 3, 0]}>
        {Array.from({ length: 12 }).map((_, i) => (
          <mesh key={i} position={[i * 0.4 - 2.4, i * 0.3 - 1.8, 0]}>
            <boxGeometry args={[0.8, 0.25, 3]} />
            <meshStandardMaterial color="#44403c" roughness={0.5} />
          </mesh>
        ))}
      </group>

      {/* Doorways to Other Castle Wings */}

      {/* Door 1: Painting Gallery (Left Wall) */}
      <group
        position={[-14.4, 2, -5]}
        onClick={() => handleDoorClick('PAINTING_GALLERY')}
        userData={{ isInteractable: true, prompt: 'Enter Painting Gallery' }}
      >
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.2, 4, 2.5]} />
          <meshStandardMaterial color="#3a2312" />
        </mesh>
        <pointLight position={[0.5, 1, 0]} color="#fbbf24" intensity={1.5} distance={5} />
      </group>

      {/* Door 2: Library Wing (Right Wall) */}
      <group
        position={[14.4, 2, -5]}
        onClick={() => handleDoorClick('LIBRARY')}
        userData={{ isInteractable: true, prompt: 'Enter Library Wing' }}
      >
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.2, 4, 2.5]} />
          <meshStandardMaterial color="#3a2312" />
        </mesh>
        <pointLight position={[-0.5, 1, 0]} color="#fbbf24" intensity={1.5} distance={5} />
      </group>

      {/* Door 3: Secret Passages (Fireplace note trigger) */}
      <group
        position={[0, 1.5, -13.5]}
        onClick={() => {
          setActiveNote({
            title: 'Fireplace Secret Clue',
            text: 'When all 7 paintings in the gallery awaken, the hidden hearth lever unlocks the secret passage to the potion room!',
          });
        }}
        userData={{ isInteractable: true, prompt: 'Inspect Fireplace Hearth' }}
      />
    </group>
  );
};
