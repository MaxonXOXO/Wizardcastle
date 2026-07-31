import React from 'react';
import { useGameStore } from '../../state/useGameStore';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';

export const LightingAndEffects: React.FC = () => {
  const currentZone = useGameStore((state) => state.currentZone);

  return (
    <>
      {/* Dynamic Background Fog & Ambient Light based on active zone */}
      <ambientLight
        intensity={currentZone === 'FOREST' ? 0.3 : currentZone === 'FINAL_CELEBRATION' ? 0.8 : 0.45}
        color={currentZone === 'FOREST' ? '#1e293b' : '#ffedd5'}
      />

      {/* Deep Blue Moonbeam Light Source */}
      <directionalLight
        position={[20, 40, 20]}
        intensity={currentZone === 'FOREST' ? 2.5 : 1.2}
        color="#93c5fd"
        castShadow
      />

      {/* Postprocessing Glow & Bloom Effects */}
      <EffectComposer>
        <Bloom
          luminanceThreshold={0.65}
          luminanceSmoothing={0.9}
          intensity={1.2}
          mipmapBlur
        />
        <Vignette eskil={false} offset={0.2} darkness={0.65} />
      </EffectComposer>
    </>
  );
};
