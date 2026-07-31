import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, RefreshCw, BookOpen } from 'lucide-react';
import { useGameStore } from '../../state/useGameStore';

export const EndCredits: React.FC = () => {
  const currentZone = useGameStore((state) => state.currentZone);
  const setZone = useGameStore((state) => state.setZone);
  const setActiveModal = useGameStore((state) => state.setActiveModal);

  if (currentZone !== 'END_CREDITS') return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black text-amber-50 select-none p-6 overflow-hidden">
      {/* Soft warm background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.12)_0,transparent_70%)] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2.0, ease: 'easeOut' }}
        className="relative max-w-xl w-full text-center space-y-6 font-serif"
      >
        <div className="flex justify-center text-amber-400">
          <Sparkles className="w-12 h-12 animate-pulse" />
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-100 to-amber-300">
          Thank you for visiting the Castle of Memories.
        </h1>

        <p className="text-lg text-amber-200/80 italic">
          "This castle will always be yours."
        </p>

        <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => setActiveModal('SCRAPBOOK')}
            className="px-6 py-3 bg-amber-500/20 border border-amber-400 text-amber-200 font-bold rounded-full hover:bg-amber-500/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <BookOpen className="w-5 h-5" /> View Memory Album
          </button>
          <button
            onClick={() => setZone('FOREST')}
            className="px-6 py-3 bg-stone-900 border border-stone-800 text-amber-300 font-bold rounded-full hover:bg-stone-800 flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <RefreshCw className="w-5 h-5" /> Explore Castle Again
          </button>
        </div>
      </motion.div>
    </div>
  );
};
