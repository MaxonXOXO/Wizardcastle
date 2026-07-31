import { create } from 'zustand';
import type {
  Collectible,
  GameZone,
  MemoryData,
  PaintingData,
  PuzzleState,
  SpellType,
} from '../types/game';
import {
  INITIAL_COLLECTIBLES,
  INITIAL_MEMORIES,
  INITIAL_PAINTINGS,
} from '../utils/constants';

interface GameStoreState {
  currentZone: GameZone;
  previousZone: GameZone;
  activePrompt: string | null;
  activeNote: { title: string; text: string } | null;
  activeModal: 'SCRAPBOOK' | 'PAUSE' | 'LETTER' | 'NOTATION' | null;
  collectibles: Collectible[];
  memories: MemoryData[];
  paintings: PaintingData[];
  puzzles: PuzzleState;
  unlockedSpells: Record<SpellType, boolean>;
  activeSpell: SpellType | null;
  lanternOn: boolean;
  activeMemoryRealm: MemoryData | null;
  secretPassageUnlocked: boolean;
  astronomyDoorUnlocked: boolean;
  finalDoorUnlocked: boolean;
  candlesBlownOut: boolean;
  soundVolume: number;
  isMuted: boolean;
  gameStarted: boolean;

  // Actions
  setZone: (zone: GameZone) => void;
  setActivePrompt: (prompt: string | null) => void;
  setActiveNote: (note: { title: string; text: string } | null) => void;
  setActiveModal: (modal: 'SCRAPBOOK' | 'PAUSE' | 'LETTER' | 'NOTATION' | null) => void;
  toggleLantern: () => void;
  castSpell: (spell: SpellType) => void;
  interactPainting: (id: number) => void;
  unlockMemory: (id: string) => void;
  enterMemoryRealm: (memory: MemoryData) => void;
  exitMemoryRealm: () => void;
  collectItem: (id: string) => void;
  unlockSecretPassage: () => void;
  unlockAstronomyDoor: () => void;
  unlockFinalDoor: () => void;
  blowOutCandles: () => void;
  solvePuzzle: (puzzleName: keyof PuzzleState, value?: any) => void;
  setSoundVolume: (volume: number) => void;
  toggleMute: () => void;
  startGame: () => void;
}

export const useGameStore = create<GameStoreState>((set) => ({
  currentZone: 'INVITATION',
  previousZone: 'INVITATION',
  activePrompt: null,
  activeNote: null,
  activeModal: null,
  collectibles: INITIAL_COLLECTIBLES,
  memories: INITIAL_MEMORIES,
  paintings: INITIAL_PAINTINGS,
  puzzles: {
    starArranged: false,
    candlesLitOrder: [],
    paintingsRotated: false,
    wandFound: false,
    pianoMelodyPlayed: false,
    potionMixed: false,
    butterfliesCollected: 0,
  },
  unlockedSpells: {
    LUMOS: true,
    REVEAL: false,
    REPAIR: false,
    OPEN: false,
  },
  activeSpell: 'LUMOS',
  lanternOn: true,
  activeMemoryRealm: null,
  secretPassageUnlocked: false,
  astronomyDoorUnlocked: false,
  finalDoorUnlocked: false,
  candlesBlownOut: false,
  soundVolume: 0.8,
  isMuted: false,
  gameStarted: false,

  setZone: (zone) =>
    set((state) => ({
      previousZone: state.currentZone,
      currentZone: zone,
    })),

  setActivePrompt: (prompt) => set({ activePrompt: prompt }),

  setActiveNote: (note) => set({ activeNote: note }),

  setActiveModal: (modal) => set({ activeModal: modal }),

  toggleLantern: () => set((state) => ({ lanternOn: !state.lanternOn })),

  castSpell: (spell) => set({ activeSpell: spell }),

  interactPainting: (id) =>
    set((state) => {
      const updated = state.paintings.map((p) =>
        p.id === id ? { ...p, interacted: true } : p
      );
      const allInteracted = updated.every((p) => p.interacted);
      return {
        paintings: updated,
        secretPassageUnlocked: state.secretPassageUnlocked || allInteracted,
      };
    }),

  unlockMemory: (id) =>
    set((state) => ({
      memories: state.memories.map((m) =>
        m.id === id ? { ...m, unlocked: true } : m
      ),
    })),

  enterMemoryRealm: (memory) =>
    set((state) => ({
      previousZone: state.currentZone,
      currentZone: 'MEMORY_REALM',
      activeMemoryRealm: memory,
    })),

  exitMemoryRealm: () =>
    set((state) => ({
      currentZone: state.previousZone === 'MEMORY_REALM' ? 'LIBRARY' : state.previousZone,
      activeMemoryRealm: null,
    })),

  collectItem: (id) =>
    set((state) => ({
      collectibles: state.collectibles.map((c) =>
        c.id === id ? { ...c, found: true } : c
      ),
    })),

  unlockSecretPassage: () => set({ secretPassageUnlocked: true }),
  unlockAstronomyDoor: () => set({ astronomyDoorUnlocked: true }),
  unlockFinalDoor: () => set({ finalDoorUnlocked: true }),

  blowOutCandles: () => set({ candlesBlownOut: true }),

  solvePuzzle: (puzzleName, value = true) =>
    set((state) => {
      const newPuzzles = { ...state.puzzles, [puzzleName]: value };
      const astronomyUnlocked = newPuzzles.starArranged && newPuzzles.pianoMelodyPlayed;
      const finalUnlocked = astronomyUnlocked && newPuzzles.potionMixed;

      return {
        puzzles: newPuzzles,
        astronomyDoorUnlocked: state.astronomyDoorUnlocked || astronomyUnlocked,
        finalDoorUnlocked: state.finalDoorUnlocked || finalUnlocked,
      };
    }),

  setSoundVolume: (volume) => set({ soundVolume: volume }),
  toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),

  startGame: () => set({ gameStarted: true, currentZone: 'FOREST' }),
}));
