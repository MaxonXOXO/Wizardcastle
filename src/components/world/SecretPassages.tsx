import React, { useState } from 'react';
import { MemoryCrystal } from '../entities/MemoryCrystal';
import { FloatingCandles } from '../entities/FloatingCandles';
import { useGameStore } from '../../state/useGameStore';
import { soundManager } from '../../audio/SpatialAudioManager';

export const SecretPassages: React.FC = () => {
  const setZone = useGameStore((state) => state.setZone);
  const setActiveNote = useGameStore((state) => state.setActiveNote);
  const solvePuzzle = useGameStore((state) => state.solvePuzzle);
  const memories = useGameStore((state) => state.memories);

  const [potionColor, setPotionColor] = useState<string>('#9333ea');
  const [pianoNotes, setPianoNotes] = useState<number[]>([]);

  const handleMixPotion = () => {
    const colors = ['#ec4899', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];
    const nextColor = colors[(colors.indexOf(potionColor) + 1) % colors.length];
    setPotionColor(nextColor);
    soundManager.playMagicChime();
    solvePuzzle('potionMixed', true);
    setActiveNote({
      title: 'Elixir of Enlightenment',
      text: 'You mixed the bubbling cauldron! The potion turned vibrant purple-gold and unlocked the path to the Astronomy Tower Observatory!',
    });
  };

  const handlePlayPianoKey = (freq: number) => {
    soundManager.playPianoNote(freq);
    const newNotes = [...pianoNotes, freq].slice(-4);
    setPianoNotes(newNotes);

    if (newNotes.length === 4) {
      solvePuzzle('pianoMelodyPlayed', true);
      setActiveNote({
        title: 'Enchanted Harmony',
        text: 'The grand piano played the magical birthday melody! A hidden compartment unlocked, revealing glowing starry keys!',
      });
    }
  };

  return (
    <group position={[0, -20, 0]}>
      {/* Underground Secret Dungeon Stone Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#111827" roughness={0.9} />
      </mesh>

      {/* Secret Room Walls */}
      <mesh position={[0, 5, -15]}>
        <boxGeometry args={[30, 10, 1]} />
        <meshStandardMaterial color="#1f2937" roughness={0.9} />
      </mesh>

      <FloatingCandles count={20} center={[0, 5, 0]} radius={8} />

      {/* Interactive Potion Mixing Cauldron */}
      <group
        position={[-6, 1, -4]}
        onClick={handleMixPotion}
        userData={{ isInteractable: true, prompt: 'Mix Magical Potion Cauldron' }}
      >
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.9, 0.7, 1.2, 16]} />
          <meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.7} />
        </mesh>

        {/* Bubbling Potion Liquid */}
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.85, 0.85, 0.1, 16]} />
          <meshStandardMaterial color={potionColor} emissive={potionColor} emissiveIntensity={0.6} />
        </mesh>
        <pointLight color={potionColor} intensity={2.5} distance={6} />
      </group>

      {/* Interactive Playable Piano */}
      <group position={[6, 1, -4]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[3.2, 1.8, 1.4]} />
          <meshStandardMaterial color="#1c1917" roughness={0.3} />
        </mesh>

        {/* Piano White Keys */}
        {[261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25].map((freq, i) => (
          <mesh
            key={i}
            position={[i * 0.35 - 1.2, 0.95, 0.4]}
            onClick={() => handlePlayPianoKey(freq)}
            userData={{ isInteractable: true, prompt: `Play Piano Note ${i + 1}` }}
          >
            <boxGeometry args={[0.3, 0.1, 0.8]} />
            <meshStandardMaterial color="#fef3c7" roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* Memory Crystal 2 (Enchanted Meadow) */}
      {memories[1] && <MemoryCrystal memory={memories[1]} position={[0, 2, 2]} />}

      {/* Door to Astronomy Tower */}
      <group
        position={[0, 2, -14.4]}
        onClick={() => {
          soundManager.playDoorOpen();
          setZone('ASTRONOMY_TOWER');
        }}
        userData={{ isInteractable: true, prompt: 'Ascend to Astronomy Tower' }}
      >
        <mesh>
          <boxGeometry args={[3, 4, 0.2]} />
          <meshStandardMaterial color="#312e81" />
        </mesh>
        <pointLight position={[0, 0, 1]} color="#818cf8" intensity={2} distance={6} />
      </group>
    </group>
  );
};
