import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FlyingBooksProps {
  count?: number;
  center?: [number, number, number];
}

export const FlyingBooks: React.FC<FlyingBooksProps> = ({
  count = 18,
  center = [0, 4, -20],
}) => {
  const groupRef = useRef<THREE.Group>(null);

  const bookData = useRef<
    Array<{
      pos: THREE.Vector3;
      radius: number;
      speed: number;
      angle: number;
      heightOffset: number;
      coverColor: string;
    }>
  >([]);

  if (bookData.current.length === 0) {
    const colors = ['#7f1d1d', '#1e3a8a', '#14532d', '#581c87', '#78350f'];
    for (let i = 0; i < count; i++) {
      bookData.current.push({
        pos: new THREE.Vector3(...center),
        radius: 3 + Math.random() * 8,
        speed: (Math.random() > 0.5 ? 1 : -1) * (0.3 + Math.random() * 0.4),
        angle: Math.random() * Math.PI * 2,
        heightOffset: Math.random() * 4 - 2,
        coverColor: colors[i % colors.length],
      });
    }
  }

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    groupRef.current.children.forEach((child, i) => {
      const data = bookData.current[i];
      if (data) {
        data.angle += data.speed * delta;
        child.position.x = center[0] + Math.cos(data.angle) * data.radius;
        child.position.z = center[2] + Math.sin(data.angle) * data.radius;
        child.position.y = center[1] + data.heightOffset + Math.sin(t * 1.5 + i) * 0.4;

        // Flapping rotation
        child.rotation.y = -data.angle + Math.PI / 2;
        child.rotation.z = Math.sin(t * 4 + i) * 0.15;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {bookData.current.map((item, idx) => (
        <group key={idx}>
          {/* Left Book Cover */}
          <mesh position={[-0.18, 0, 0]} rotation={[0, 0.2, 0]}>
            <boxGeometry args={[0.35, 0.45, 0.04]} />
            <meshStandardMaterial color={item.coverColor} roughness={0.4} />
          </mesh>
          {/* Right Book Cover */}
          <mesh position={[0.18, 0, 0]} rotation={[0, -0.2, 0]}>
            <boxGeometry args={[0.35, 0.45, 0.04]} />
            <meshStandardMaterial color={item.coverColor} roughness={0.4} />
          </mesh>
          {/* Glowing Gold Pages */}
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.3, 0.4, 0.08]} />
            <meshStandardMaterial color="#fef08a" emissive="#fef08a" emissiveIntensity={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
