import React from 'react';
import { motion } from 'framer-motion';
import { X, Volume2, VolumeX, HelpCircle, RefreshCw } from 'lucide-react';
import { useGameStore } from '../../state/useGameStore';
import { soundManager } from '../../audio/SpatialAudioManager';

export const PauseMenuModal: React.FC = () => {
  const activeModal = useGameStore((state) => state.activeModal);
  const setActiveModal = useGameStore((state) => state.setActiveModal);
  const soundVolume = useGameStore((state) => state.soundVolume);
  const setSoundVolume = useGameStore((state) => state.setSoundVolume);
  const isMuted = useGameStore((state) => state.isMuted);
  const toggleMute = useGameStore((state) => state.toggleMute);
  const setZone = useGameStore((state) => state.setZone);

  if (activeModal !== 'PAUSE') return null;

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setSoundVolume(val);
    soundManager.setMasterVolume(isMuted ? 0 : val);
  };

  const handleMuteToggle = () => {
    toggleMute();
    soundManager.setMasterVolume(!isMuted ? 0 : soundVolume);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative max-w-md w-full bg-[#1c1815] border border-amber-500/40 rounded-2xl p-6 shadow-2xl text-amber-100 font-serif"
      >
        <div className="flex justify-between items-center border-b border-amber-500/20 pb-4 mb-6">
          <h3 className="text-xl font-bold text-amber-200">Castle Pause Menu</h3>
          <button
            onClick={() => setActiveModal(null)}
            className="p-2 text-amber-400 hover:text-amber-200 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Volume Slider */}
        <div className="mb-6 space-y-2">
          <div className="flex justify-between items-center text-sm text-amber-300">
            <span className="flex items-center gap-2">
              {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
              Master Audio Volume
            </span>
            <span>{isMuted ? 'Muted' : `${Math.round(soundVolume * 100)}%`}</span>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={soundVolume}
              onChange={handleVolumeChange}
              className="w-full accent-amber-400 cursor-pointer"
            />
            <button
              onClick={handleMuteToggle}
              className="px-3 py-1 bg-stone-800 border border-stone-700 rounded text-xs text-amber-300 hover:bg-stone-700"
            >
              {isMuted ? 'Unmute' : 'Mute'}
            </button>
          </div>
        </div>

        {/* Controls Reference */}
        <div className="bg-stone-950/60 p-4 rounded-xl border border-amber-500/20 mb-6 space-y-2 text-xs text-amber-200/80">
          <h4 className="font-bold text-amber-400 text-sm mb-2 flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4" /> Controls Guide
          </h4>
          <div className="grid grid-cols-2 gap-2">
            <div><kbd className="px-1.5 py-0.5 bg-stone-800 rounded border border-stone-700 font-mono">WASD</kbd> Move</div>
            <div><kbd className="px-1.5 py-0.5 bg-stone-800 rounded border border-stone-700 font-mono">Shift</kbd> Run</div>
            <div><kbd className="px-1.5 py-0.5 bg-stone-800 rounded border border-stone-700 font-mono">Space</kbd> Jump</div>
            <div><kbd className="px-1.5 py-0.5 bg-stone-800 rounded border border-stone-700 font-mono">E</kbd> Interact</div>
            <div><kbd className="px-1.5 py-0.5 bg-stone-800 rounded border border-stone-700 font-mono">F</kbd> Lantern</div>
            <div><kbd className="px-1.5 py-0.5 bg-stone-800 rounded border border-stone-700 font-mono">Mouse</kbd> Look</div>
          </div>
        </div>

        {/* Resume & Restart Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => setActiveModal(null)}
            className="w-full py-3 bg-amber-500/30 border border-amber-400 text-amber-100 font-bold rounded-xl hover:bg-amber-500/40 transition-all cursor-pointer"
          >
            Resume Exploration
          </button>
          <button
            onClick={() => {
              setActiveModal(null);
              setZone('FOREST');
            }}
            className="w-full py-3 bg-stone-900 border border-stone-800 text-amber-300/80 text-sm rounded-xl hover:bg-stone-800 flex items-center justify-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" /> Return to Castle Gates
          </button>
        </div>
      </motion.div>
    </div>
  );
};
