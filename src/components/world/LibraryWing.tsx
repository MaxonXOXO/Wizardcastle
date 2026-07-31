import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { FlyingBooks } from '../entities/FlyingBooks';
import { FloatingCandles } from '../entities/FloatingCandles';
import { MemoryCrystal } from '../entities/MemoryCrystal';
import { useGameStore } from '../../state/useGameStore';
import { soundManager } from '../../audio/SpatialAudioManager';

export const LibraryWing: React.FC = () => {
  const setZone = useGameStore((state) => state.setZone);
  const setActiveNote = useGameStore((state) => state.setActiveNote);
  const memories = useGameStore((state) => state.memories);

  const secretShelfRef = useRef<THREE.Group>(null);
  const secretUnlocked = useGameStore((state) => state.secretPassageUnlocked);
  const unlockSecretPassage = useGameStore((state) => state.unlockSecretPassage);

  useFrame((_, delta) => {
    if (secretShelfRef.current && secretUnlocked) {
      secretShelfRef.current.position.x = THREE.MathUtils.lerp(
        secretShelfRef.current.position.x,
        -11,
        delta * 2
      );
    }
  });

  const handlePullBook = () => {
    unlockSecretPassage();
    soundManager.playMagicChime();
    setActiveNote({
      title: 'Ancient Tome of Secrets',
      text: 'You pulled the glowing golden leather tome! The heavy oak bookshelf smoothly rotates aside, revealing the Secret Passages!',
    });
  };

  return (
    <group position={[30, 0, 0]}>
      {/* 3-Level Library Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[26, 36]} />
        <meshStandardMaterial color="#1e1814" roughness={0.6} />
      </mesh>

      {/* Library High Walls */}
      <mesh position={[-13, 8, 0]}>
        <boxGeometry args={[1, 16, 36]} />
        <meshStandardMaterial color="#2d221c" roughness={0.8} />
      </mesh>
      <mesh position={[13, 8, 0]}>
        <boxGeometry args={[1, 16, 36]} />
        <meshStandardMaterial color="#2d221c" roughness={0.8} />
      </mesh>

      {/* Flying Books & Floating Candles */}
      <FlyingBooks count={22} center={[0, 5, 0]} />
      <FloatingCandles count={25} center={[0, 7, 0]} radius={8} />

      {/* Giant Bookshelves along left and right */}
      {Array.from({ length: 6 }).map((_, i) => (
        <group key={i} position={[-12, 4, i * 5 - 12]}>
          <mesh>
            <boxGeometry args={[1.5, 8, 4]} />
            <meshStandardMaterial color="#451a03" roughness={0.6} />
          </mesh>
        </group>
      ))}

      {/* Rotating Secret Bookshelf on Back Wall */}
      <group ref={secretShelfRef} position={[-8, 4, -17.2]}>
        <mesh
          onClick={handlePullBook}
          userData={{ isInteractable: true, prompt: 'Pull Golden Book' }}
        >
          <boxGeometry args={[6, 8, 1]} />
          <meshStandardMaterial color="#78350f" roughness={0.5} />
        </mesh>
        <pointLight position={[0, 0, 1]} color="#fbbf24" intensity={1.5} distance={5} />
      </group>

      {/* Secret Passage Doorway behind bookshelf */}
      {secretUnlocked && (
        <group
          position={[-8, 2, -17.8]}
          onClick={() => {
            soundManager.playDoorOpen();
            setZone('SECRET_PASSAGES');
          }}
          userData={{ isInteractable: true, prompt: 'Enter Secret Passages' }}
        >
          <mesh>
            <boxGeometry args={[3, 4, 0.2]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
        </group>
      )}

      {/* Memory Crystal 1 (Sunset Beach) placed at Library balcony center */}
      {memories[0] && <MemoryCrystal memory={memories[0]} position={[0, 2.5, 0]} />}

      {/* Return to Entrance Hall Door */}
      <group
        position={[0, 2, 17]}
        onClick={() => {
          soundManager.playDoorOpen();
          setZone('ENTRANCE_HALL');
        }}
        userData={{ isInteractable: true, prompt: 'Return to Entrance Hall' }}
      >
        <mesh>
          <boxGeometry args={[3, 4, 0.2]} />
          <meshStandardMaterial color="#3a2312" />
        </mesh>
      </group>
    </group>
  );
};
