import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Compass, Volume2 } from 'lucide-react';
import { useGameStore } from '../../state/useGameStore';
import { soundManager } from '../../audio/SpatialAudioManager';

export const InvitationModal: React.FC = () => {
  const startGame = useGameStore((state) => state.startGame);

  const handleBegin = () => {
    soundManager.init();
    soundManager.playForestWind();
    soundManager.playMagicChime();
    startGame();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-[#090a0f] via-[#0f172a] to-[#1e1b4b] text-amber-50 select-none p-4 overflow-hidden">
      {/* Shimmering background overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.15)_0,transparent_70%)] pointer-events-none" />

      {/* Floating starry particles */}
      <div className="absolute inset-0 opacity-40 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="relative max-w-xl w-full bg-[#1c1917]/90 backdrop-blur-xl border border-amber-500/30 rounded-2xl p-8 shadow-2xl shadow-amber-900/40 text-center"
      >
        <div className="flex justify-center mb-4 text-amber-400">
          <Sparkles className="w-12 h-12 animate-pulse" />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-xs uppercase tracking-[0.4em] text-amber-400/80 mb-2"
        >
          Project Codename
        </motion.p>

        <h1 className="text-4xl sm:text-5xl font-serif tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-100 to-amber-300 drop-shadow-md mb-6">
          Castle of Memories
        </h1>

        <div className="space-y-4 my-6 font-serif text-lg text-amber-200/90 leading-relaxed italic bg-amber-950/20 p-6 rounded-xl border border-amber-500/20">
          <p>"Tonight, the castle awakens.</p>
          <p>The paintings remember.</p>
          <p>The halls whisper.</p>
          <p className="text-amber-300 font-semibold">And someone has been waiting for you..."</p>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-amber-300/70 mb-8">
          <Volume2 className="w-4 h-4 text-amber-400" />
          <span>Headphones recommended for spatial 3D audio experience</span>
        </div>

        <motion.button
          whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(251,191,36,0.5)' }}
          whileTap={{ scale: 0.96 }}
          onClick={handleBegin}
          className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-stone-950 font-bold text-lg rounded-full shadow-lg border border-amber-300 flex items-center justify-center gap-3 mx-auto transition-all cursor-pointer"
        >
          <Compass className="w-5 h-5" />
          <span>Begin Journey</span>
        </motion.button>
      </motion.div>
    </div>
  );
};
