import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore } from '../../state/useGameStore';
import { soundManager } from '../../audio/SpatialAudioManager';

export const ForestExterior: React.FC = () => {
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);
  const setZone = useGameStore((state) => state.setZone);

  // Auto-open grand doors when player gets close
  useFrame(({ camera }) => {
    const distToGates = camera.position.distanceTo(new THREE.Vector3(0, 1.6, 0));

    if (distToGates < 6.0 && leftDoorRef.current && rightDoorRef.current) {
      // Smoothly swing doors open
      leftDoorRef.current.rotation.y = THREE.MathUtils.lerp(leftDoorRef.current.rotation.y, -Math.PI / 2.2, 0.05);
      rightDoorRef.current.rotation.y = THREE.MathUtils.lerp(rightDoorRef.current.rotation.y, Math.PI / 2.2, 0.05);

      if (distToGates < 2.0) {
        soundManager.playDoorOpen();
        setZone('ENTRANCE_HALL');
      }
    }
  });

  return (
    <group position={[0, 0, 15]}>
      {/* Moonlit Night Ground Terrain */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#0f172a" roughness={0.9} metalness={0.1} />
      </mesh>

      {/* Stone Castle Wall Facade */}
      <mesh position={[-15, 6, -10]}>
        <boxGeometry args={[18, 12, 2]} />
        <meshStandardMaterial color="#1e293b" roughness={0.7} />
      </mesh>
      <mesh position={[15, 6, -10]}>
        <boxGeometry args={[18, 12, 2]} />
        <meshStandardMaterial color="#1e293b" roughness={0.7} />
      </mesh>
      <mesh position={[0, 11, -10]}>
        <boxGeometry args={[12, 4, 2]} />
        <meshStandardMaterial color="#1e293b" roughness={0.7} />
      </mesh>

      {/* Grand Arch Doorframe */}
      <group position={[0, 4.5, -9.9]}>
        {/* Left Wooden Door Wing */}
        <group ref={leftDoorRef} position={[-2.5, 0, 0]}>
          <mesh position={[1.25, 0, 0]}>
            <boxGeometry args={[2.5, 9, 0.3]} />
            <meshStandardMaterial color="#3a2312" roughness={0.5} />
          </mesh>
          {/* Iron Door Handle */}
          <mesh position={[2.2, 0, 0.2]}>
            <torusGeometry args={[0.2, 0.04, 8, 16]} />
            <meshStandardMaterial color="#fbbf24" metalness={0.8} />
          </mesh>
        </group>

        {/* Right Wooden Door Wing */}
        <group ref={rightDoorRef} position={[2.5, 0, 0]}>
          <mesh position={[-1.25, 0, 0]}>
            <boxGeometry args={[2.5, 9, 0.3]} />
            <meshStandardMaterial color="#3a2312" roughness={0.5} />
          </mesh>
          <mesh position={[-2.2, 0, 0.2]}>
            <torusGeometry args={[0.2, 0.04, 8, 16]} />
            <meshStandardMaterial color="#fbbf24" metalness={0.8} />
          </mesh>
        </group>
      </group>

      {/* Forest Trees */}
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i / 24) * Math.PI * 2;
        const radius = 18 + (i % 5) * 3;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius + 10;
        return (
          <group key={i} position={[x, 0, z]}>
            {/* Trunk */}
            <mesh position={[0, 3, 0]}>
              <cylinderGeometry args={[0.4, 0.7, 6, 8]} />
              <meshStandardMaterial color="#271d15" />
            </mesh>
            {/* Foliage Cone */}
            <mesh position={[0, 7, 0]}>
              <coneGeometry args={[3, 8, 8]} />
              <meshStandardMaterial color="#064e3b" roughness={0.8} />
            </mesh>
          </group>
        );
      })}

      {/* Glowing Fireflies */}
      {Array.from({ length: 30 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.5) * 30,
            1 + Math.random() * 4,
            Math.random() * 30 - 5,
          ]}
        >
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshBasicMaterial color="#fef08a" />
        </mesh>
      ))}

      {/* Warm Torches at Castle Gates */}
      <group position={[-3.2, 4, -9.5]}>
        <pointLight color="#ff8800" intensity={2.0} distance={10} />
      </group>
      <group position={[3.2, 4, -9.5]}>
        <pointLight color="#ff8800" intensity={2.0} distance={10} />
      </group>
    </group>
  );
};
