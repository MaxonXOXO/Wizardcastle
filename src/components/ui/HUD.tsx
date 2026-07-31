import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, BookOpen, Menu } from 'lucide-react';
import { useGameStore } from '../../state/useGameStore';

export const HUD: React.FC = () => {
  const activePrompt = useGameStore((state) => state.activePrompt);
  const lanternOn = useGameStore((state) => state.lanternOn);
  const toggleLantern = useGameStore((state) => state.toggleLantern);
  const setActiveModal = useGameStore((state) => state.setActiveModal);
  const activeSpell = useGameStore((state) => state.activeSpell);

  return (
    <div className="fixed inset-0 pointer-events-none z-30 select-none flex flex-col justify-between p-6">
      {/* Top Bar - Minimal Controls */}
      <div className="flex justify-between items-center w-full">
        {/* Spell indicator */}
        <div className="flex items-center gap-3 bg-stone-900/60 backdrop-blur-md border border-amber-500/20 px-4 py-2 rounded-full text-amber-200/90 text-sm">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="font-serif tracking-widest text-xs uppercase">Spell: {activeSpell}</span>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-3 pointer-events-auto">
          <button
            onClick={toggleLantern}
            title="Toggle Lantern [F]"
            className={`p-3 rounded-full border transition-all cursor-pointer ${
              lanternOn
                ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.4)]'
                : 'bg-stone-900/60 border-stone-700 text-stone-400'
            }`}
          >
            <Flame className="w-5 h-5" />
          </button>

          <button
            onClick={() => setActiveModal('SCRAPBOOK')}
            title="Open Memory Scrapbook [Tab]"
            className="p-3 rounded-full bg-stone-900/60 border border-amber-500/30 text-amber-200/90 hover:text-amber-100 hover:border-amber-400 transition-all cursor-pointer"
          >
            <BookOpen className="w-5 h-5" />
          </button>

          <button
            onClick={() => setActiveModal('PAUSE')}
            title="Pause Menu [ESC]"
            className="p-3 rounded-full bg-stone-900/60 border border-amber-500/30 text-amber-200/90 hover:text-amber-100 hover:border-amber-400 transition-all cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Center Crosshair Dot */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div className="w-1.5 h-1.5 rounded-full bg-amber-200/80 shadow-[0_0_6px_rgba(251,191,36,0.8)]" />
      </div>

      {/* Bottom Center Prompt - IMMERSION FIRST */}
      <div className="w-full flex justify-center pb-6">
        <AnimatePresence>
          {activePrompt && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="bg-stone-950/85 border border-amber-400/50 backdrop-blur-md px-6 py-3 rounded-full text-amber-200 font-serif text-sm tracking-wide shadow-2xl flex items-center gap-3"
            >
              <kbd className="px-2.5 py-1 bg-amber-500/20 border border-amber-400/40 rounded text-xs font-mono text-amber-300 font-bold">
                E
              </kbd>
              <span>{activePrompt}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
