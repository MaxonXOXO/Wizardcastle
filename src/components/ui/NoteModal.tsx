import React from 'react';
import { motion } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import { useGameStore } from '../../state/useGameStore';

export const NoteModal: React.FC = () => {
  const activeNote = useGameStore((state) => state.activeNote);
  const setActiveNote = useGameStore((state) => state.setActiveNote);

  if (!activeNote) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="relative max-w-lg w-full bg-[#27201a] border-2 border-amber-500/40 rounded-2xl p-8 shadow-2xl text-amber-100 font-serif leading-relaxed"
      >
        <button
          onClick={() => setActiveNote(null)}
          className="absolute top-4 right-4 p-2 text-amber-400 hover:text-amber-200 cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-2 text-amber-400 mb-4">
          <Sparkles className="w-5 h-5" />
          <h3 className="text-xl font-bold tracking-wide">{activeNote.title}</h3>
        </div>

        <div className="bg-[#1c1713] p-6 rounded-xl border border-amber-600/20 text-amber-200/90 whitespace-pre-line text-base italic shadow-inner">
          {activeNote.text}
        </div>

        <div className="mt-6 text-center text-xs text-amber-400/60 uppercase tracking-widest">
          Press ESC or Close to return
        </div>
      </motion.div>
    </div>
  );
};
