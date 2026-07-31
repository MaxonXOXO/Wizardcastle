import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Book, Sparkles, Star, Heart, Lock } from 'lucide-react';
import { useGameStore } from '../../state/useGameStore';

export const ScrapbookModal: React.FC = () => {
  const activeModal = useGameStore((state) => state.activeModal);
  const setActiveModal = useGameStore((state) => state.setActiveModal);
  const collectibles = useGameStore((state) => state.collectibles);
  const memories = useGameStore((state) => state.memories);
  const paintings = useGameStore((state) => state.paintings);

  const [activeTab, setActiveTab] = useState<'MEMORIES' | 'COLLECTIBLES' | 'PAINTINGS'>('MEMORIES');

  if (activeModal !== 'SCRAPBOOK') return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative max-w-4xl w-full max-h-[85vh] bg-[#1a1410] border border-amber-500/40 rounded-2xl p-6 sm:p-8 shadow-2xl text-amber-100 flex flex-col"
      >
        {/* Header */}
        <div className="flex justify-between items-center border-b border-amber-500/20 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <Book className="w-7 h-7 text-amber-400" />
            <h2 className="text-2xl font-serif font-bold text-amber-200">Enchanted Scrapbook</h2>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="p-2 text-amber-400 hover:text-amber-200 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-3 mb-6">
          {(['MEMORIES', 'COLLECTIBLES', 'PAINTINGS'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-full font-serif text-sm transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-amber-500/30 border border-amber-400 text-amber-200 shadow-[0_0_15px_rgba(251,191,36,0.2)]'
                  : 'bg-stone-900/50 border border-stone-800 text-stone-400 hover:text-amber-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content Area */}
        <div className="flex-1 overflow-y-auto pr-2 space-y-4">
          {activeTab === 'MEMORIES' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {memories.map((mem) => (
                <div
                  key={mem.id}
                  className={`p-5 rounded-xl border transition-all ${
                    mem.unlocked
                      ? 'bg-amber-950/20 border-amber-500/30 text-amber-200'
                      : 'bg-stone-950/50 border-stone-800 text-stone-600'
                  }`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-serif font-bold text-lg text-amber-300 flex items-center gap-2">
                      {mem.unlocked ? <Sparkles className="w-4 h-4 text-amber-400" /> : <Lock className="w-4 h-4 text-stone-600" />}
                      {mem.title}
                    </h4>
                    <span className="text-xs text-amber-400/60 font-mono">{mem.date}</span>
                  </div>
                  <p className="text-xs uppercase tracking-wider text-amber-400/80 mb-2">{mem.subtitle}</p>
                  <p className="text-sm italic text-amber-100/80 font-serif leading-relaxed">
                    {mem.unlocked ? mem.note : 'Touch the glowing crystal in the castle to unlock this memory.'}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'COLLECTIBLES' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {collectibles.map((item) => (
                <div
                  key={item.id}
                  className={`p-4 rounded-xl border flex flex-col justify-between ${
                    item.found
                      ? 'bg-amber-950/30 border-amber-500/40 text-amber-200'
                      : 'bg-stone-950/60 border-stone-800 text-stone-600'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 mb-2 text-amber-400">
                      {item.found ? <Heart className="w-4 h-4 fill-amber-400" /> : <Lock className="w-4 h-4" />}
                      <h4 className="font-serif font-bold text-sm">{item.name}</h4>
                    </div>
                    <p className="text-xs text-amber-200/80 italic mb-2">{item.found ? item.description : 'Hidden somewhere in the castle...'}</p>
                  </div>
                  <span className="text-[10px] text-amber-400/60 font-mono self-end">Location: {item.location}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'PAINTINGS' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {paintings.map((p) => (
                <div
                  key={p.id}
                  className={`p-5 rounded-xl border ${
                    p.interacted
                      ? 'bg-amber-950/30 border-amber-500/40 text-amber-200'
                      : 'bg-stone-950/50 border-stone-800 text-stone-600'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Star className={`w-4 h-4 ${p.interacted ? 'text-amber-400 fill-amber-400' : 'text-stone-600'}`} />
                    <h4 className="font-serif font-bold text-base">{p.title}</h4>
                  </div>
                  <p className="text-xs text-stone-400 mb-2">{p.description}</p>
                  <p className="text-xs text-amber-300 italic bg-amber-950/40 p-3 rounded-lg border border-amber-500/20">
                    {p.interacted ? p.hint : 'Press E in front of the painting to awaken its magic.'}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
