import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FloatingCandlesProps {
  count?: number;
  center?: [number, number, number];
  radius?: number;
}

export const FloatingCandles: React.FC<FloatingCandlesProps> = ({
  count = 35,
  center = [0, 6, 0],
  radius = 12,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const candleData = useRef<
    Array<{
      pos: THREE.Vector3;
      initialY: number;
      speed: number;
      offset: number;
    }>
  >([]);

  // Generate random candle positions once
  if (candleData.current.length === 0) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = Math.random() * radius;
      const x = center[0] + Math.cos(angle) * r;
      const y = center[1] + (Math.random() * 3 - 1.5);
      const z = center[2] + Math.sin(angle) * r;

      candleData.current.push({
        pos: new THREE.Vector3(x, y, z),
        initialY: y,
        speed: 0.8 + Math.random() * 0.8,
        offset: Math.random() * Math.PI * 2,
      });
    }
  }

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    groupRef.current.children.forEach((child, i) => {
      const data = candleData.current[i];
      if (data) {
        child.position.y = data.initialY + Math.sin(t * data.speed + data.offset) * 0.35;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {candleData.current.map((item, idx) => (
        <group key={idx} position={item.pos.toArray()}>
          {/* Candle wax body */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.45, 12]} />
            <meshStandardMaterial color="#fef3c7" roughness={0.3} />
          </mesh>

          {/* Candle Wick */}
          <mesh position={[0, 0.24, 0]}>
            <cylinderGeometry args={[0.01, 0.01, 0.08, 6]} />
            <meshBasicMaterial color="#1c1917" />
          </mesh>

          {/* Glowing Flame */}
          <mesh position={[0, 0.32, 0]}>
            <sphereGeometry args={[0.06, 12, 12]} />
            <meshBasicMaterial color="#ffaa00" />
          </mesh>

          {/* Warm Amber Light for every 3rd candle to keep performance high */}
          {idx % 3 === 0 && (
            <pointLight
              position={[0, 0.35, 0]}
              color="#ff9900"
              intensity={0.8}
              distance={4}
              decay={2}
            />
          )}
        </group>
      ))}
    </group>
  );
};
