import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { FPSPlayer } from '../player/FPSPlayer';
import { LightingAndEffects } from './LightingAndEffects';
import { ForestExterior } from '../world/ForestExterior';
import { EntranceHall } from '../world/EntranceHall';
import { PaintingGallery } from '../world/PaintingGallery';
import { LibraryWing } from '../world/LibraryWing';
import { MemoryRealms } from '../world/MemoryRealms';
import { SecretPassages } from '../world/SecretPassages';
import { AstronomyTower } from '../world/AstronomyTower';
import { FinalCelebration } from '../world/FinalCelebration';
import { useGameStore } from '../../state/useGameStore';

export const SceneCanvas: React.FC = () => {
  const currentZone = useGameStore((state) => state.currentZone);

  // Position player appropriately for each zone transition
  const getPlayerPos = (): [number, number, number] => {
    switch (currentZone) {
      case 'FOREST':
        return [0, 1.6, 25];
      case 'ENTRANCE_HALL':
        return [0, 1.6, 10];
      case 'PAINTING_GALLERY':
        return [-30, 1.6, 16];
      case 'LIBRARY':
        return [30, 1.6, 14];
      case 'MEMORY_REALM':
        return [0, 101.6, 4];
      case 'SECRET_PASSAGES':
        return [0, -18.4, 10];
      case 'ASTRONOMY_TOWER':
        return [0, 41.6, 10];
      case 'FINAL_CELEBRATION':
        return [0, 81.6, 8];
      default:
        return [0, 1.6, 25];
    }
  };

  if (currentZone === 'INVITATION') return null;

  return (
    <div className="w-full h-screen bg-[#090a0f] relative overflow-hidden">
      <Canvas
        camera={{ position: getPlayerPos(), fov: 65, near: 0.1, far: 500 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <LightingAndEffects />
          <FPSPlayer key={currentZone} position={getPlayerPos()} />

          {/* Render Active Castle Zone */}
          {currentZone === 'FOREST' && <ForestExterior />}
          {currentZone === 'ENTRANCE_HALL' && <EntranceHall />}
          {currentZone === 'PAINTING_GALLERY' && <PaintingGallery />}
          {currentZone === 'LIBRARY' && <LibraryWing />}
          {currentZone === 'MEMORY_REALM' && <MemoryRealms />}
          {currentZone === 'SECRET_PASSAGES' && <SecretPassages />}
          {currentZone === 'ASTRONOMY_TOWER' && <AstronomyTower />}
          {currentZone === 'FINAL_CELEBRATION' && <FinalCelebration />}
        </Suspense>
      </Canvas>
    </div>
  );
};
