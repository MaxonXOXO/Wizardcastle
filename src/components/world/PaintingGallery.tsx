import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore } from '../../state/useGameStore';
import { soundManager } from '../../audio/SpatialAudioManager';
import { FloatingCandles } from '../entities/FloatingCandles';

export const PaintingGallery: React.FC = () => {
  const paintings = useGameStore((state) => state.paintings);
  const interactPainting = useGameStore((state) => state.interactPainting);
  const setActiveNote = useGameStore((state) => state.setActiveNote);
  const setZone = useGameStore((state) => state.setZone);

  const waterMeshRef = useRef<THREE.Mesh>(null);
  const catRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (waterMeshRef.current) {
      (waterMeshRef.current.material as THREE.MeshStandardMaterial).opacity =
        0.7 + Math.sin(t * 3) * 0.2;
    }
    if (catRef.current) {
      catRef.current.position.y = Math.abs(Math.sin(t * 4)) * 0.2;
    }
  });

  const handlePaintingClick = (id: number) => {
    interactPainting(id);
    soundManager.playMagicChime();

    const painting = paintings.find((p) => p.id === id);
    if (painting) {
      setActiveNote({
        title: painting.title,
        text: `${painting.description}\n\n✨ ${painting.hint}`,
      });
    }
  };

  return (
    <group position={[-30, 0, 0]}>
      {/* Gallery Hallway Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[14, 40]} />
        <meshStandardMaterial color="#271c19" roughness={0.5} />
      </mesh>

      {/* Gallery Walls */}
      <mesh position={[-7, 5, 0]}>
        <boxGeometry args={[1, 10, 40]} />
        <meshStandardMaterial color="#3c2a21" roughness={0.8} />
      </mesh>
      <mesh position={[7, 5, 0]}>
        <boxGeometry args={[1, 10, 40]} />
        <meshStandardMaterial color="#3c2a21" roughness={0.8} />
      </mesh>

      {/* Floating Candles */}
      <FloatingCandles count={15} center={[0, 6, 0]} radius={5} />

      {/* 7 Interactive Magic Paintings mounted on left & right walls */}
      {paintings.map((p, idx) => {
        const side = idx % 2 === 0 ? -6.4 : 6.4;
        const zPos = (idx - 3) * 5;
        const rotY = idx % 2 === 0 ? Math.PI / 2 : -Math.PI / 2;

        return (
          <group
            key={p.id}
            position={[side, 4, zPos]}
            rotation={[0, rotY, 0]}
            onClick={() => handlePaintingClick(p.id)}
            userData={{
              isInteractable: true,
              prompt: `Inspect Painting: ${p.title}`,
            }}
          >
            {/* Ornate Gold Picture Frame */}
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[2.4, 3.2, 0.15]} />
              <meshStandardMaterial color="#d97706" metalness={0.7} roughness={0.3} />
            </mesh>

            {/* Canvas Surface */}
            <mesh position={[0, 0, 0.1]}>
              <planeGeometry args={[2.0, 2.8]} />
              <meshStandardMaterial
                color={p.interacted ? '#fef08a' : '#1e3a8a'}
                roughness={0.4}
                emissive={p.interacted ? '#f59e0b' : '#000000'}
                emissiveIntensity={p.interacted ? 0.4 : 0}
              />
            </mesh>

            {/* Special Visual FX for individual paintings */}
            {p.id === 1 && (
              <mesh ref={waterMeshRef} position={[0, 0, 0.12]}>
                <planeGeometry args={[1.8, 2.6]} />
                <meshStandardMaterial color="#38bdf8" transparent opacity={0.8} />
              </mesh>
            )}

            {p.id === 4 && p.interacted && (
              <mesh ref={catRef} position={[0, -1.2, 0.4]}>
                <sphereGeometry args={[0.15, 8, 8]} />
                <meshStandardMaterial color="#fbbf24" metalness={0.9} />
              </mesh>
            )}

            {/* Warm Candle Sconce beside Frame */}
            <pointLight position={[1.4, 0, 0.3]} color="#ff9900" intensity={1.2} distance={4} />
          </group>
        );
      })}

      {/* Return Door to Entrance Hall */}
      <group
        position={[0, 2, 19]}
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
