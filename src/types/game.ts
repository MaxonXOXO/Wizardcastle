export type GameZone =
  | 'INVITATION'
  | 'FOREST'
  | 'ENTRANCE_HALL'
  | 'PAINTING_GALLERY'
  | 'LIBRARY'
  | 'MEMORY_REALM'
  | 'SECRET_PASSAGES'
  | 'ASTRONOMY_TOWER'
  | 'FINAL_CELEBRATION'
  | 'END_CREDITS';

export type SpellType = 'LUMOS' | 'REVEAL' | 'REPAIR' | 'OPEN';

export type CollectibleCategory =
  | 'letter'
  | 'wish'
  | 'photo'
  | 'star'
  | 'feather'
  | 'butterfly'
  | 'music_box'
  | 'frog'
  | 'cake_slice';

export interface Collectible {
  id: string;
  name: string;
  category: CollectibleCategory;
  description: string;
  found: boolean;
  image?: string;
  location: string;
}

export interface MemoryData {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  theme: 'beach' | 'meadow' | 'nebula';
  note: string;
  photoUrl?: string;
  voiceNoteUrl?: string;
  unlocked: boolean;
}

export interface PaintingData {
  id: number;
  title: string;
  description: string;
  interacted: boolean;
  type: 'lake' | 'childhood' | 'family' | 'pet' | 'bird' | 'mirror' | 'constellation';
  hint: string;
}

export interface PuzzleState {
  starArranged: boolean;
  candlesLitOrder: number[];
  paintingsRotated: boolean;
  wandFound: boolean;
  pianoMelodyPlayed: boolean;
  potionMixed: boolean;
  butterfliesCollected: number;
}
