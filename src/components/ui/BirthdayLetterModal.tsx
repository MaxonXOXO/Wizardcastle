import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, Flame } from 'lucide-react';
import { useGameStore } from '../../state/useGameStore';
import { soundManager } from '../../audio/SpatialAudioManager';

export const BirthdayLetterModal: React.FC = () => {
  const activeModal = useGameStore((state) => state.activeModal);
  const setActiveModal = useGameStore((state) => state.setActiveModal);
  const candlesBlownOut = useGameStore((state) => state.candlesBlownOut);
  const blowOutCandles = useGameStore((state) => state.blowOutCandles);
  const setZone = useGameStore((state) => state.setZone);

  useEffect(() => {
    if (activeModal === 'LETTER') {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#fbbf24', '#f59e0b', '#d97706', '#67e8f9', '#c084fc'],
      });
      soundManager.playFireworkExplosion();
    }
  }, [activeModal]);

  const handleBlowOut = () => {
    blowOutCandles();
    soundManager.playMagicChime();
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.5 },
    });
    setTimeout(() => {
      setActiveModal(null);
      setZone('END_CREDITS');
    }, 4000);
  };

  if (activeModal !== 'LETTER') return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="relative max-w-2xl w-full bg-gradient-to-b from-[#2a1d12] via-[#1f150d] to-[#120b06] border-2 border-amber-400/60 rounded-3xl p-8 sm:p-10 shadow-[0_0_50px_rgba(251,191,36,0.3)] text-amber-100 font-serif leading-relaxed text-center"
      >
        <div className="flex justify-center mb-6">
          <Heart className="w-14 h-14 text-amber-400 fill-amber-400 animate-pulse drop-shadow-[0_0_15px_rgba(251,191,36,0.8)]" />
        </div>

        <h2 className="text-3xl sm:text-4xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-100 to-amber-300 mb-6">
          A Message from the Heart
        </h2>

        <div className="space-y-4 my-8 text-lg sm:text-xl text-amber-200/90 italic bg-amber-950/30 p-8 rounded-2xl border border-amber-500/30 shadow-inner">
          <p>"Every room you explored was a memory.</p>
          <p>Every secret was a smile.</p>
          <p>Every light was a wish.</p>
          <p className="text-2xl font-bold text-amber-300 not-italic my-4">Happy Birthday!</p>
          <p className="text-amber-100">This castle will always be yours."</p>
        </div>

        {!candlesBlownOut ? (
          <div className="mt-8">
            <p className="text-sm text-amber-300/80 mb-4 flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Make a birthday wish and blow out the floating candles!
            </p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(251,191,36,0.6)' }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBlowOut}
              className="px-10 py-4 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-stone-950 font-bold text-lg rounded-full shadow-2xl border border-amber-200 flex items-center justify-center gap-3 mx-auto cursor-pointer"
            >
              <Flame className="w-6 h-6 fill-stone-950" />
              <span>Blow Out Candles</span>
            </motion.button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8 text-amber-300 font-serif text-lg italic"
          >
            Thousands of glowing fireflies burst into the starlit sky...
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};
