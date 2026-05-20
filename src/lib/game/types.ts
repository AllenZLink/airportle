export type TileState = 'correct' | 'present' | 'absent';

export type KeyState = TileState;

export interface Airport {
  code: string;
  name: string;
  city?: string;
  country?: string;
}

export interface GuessEntry {
  guess: string;
  result: TileState[];
}

export interface Stats {
  played: number;
  wins: number;
  streak: number;
  maxStreak: number;
  distribution: number[];
}

export interface SavedGameState {
  dayIndex: number;
  guesses: GuessEntry[];
  won: boolean;
  answer: string;
}

export interface Tile {
  letter: string;
  state: TileState | '';
  filled: boolean;
  flip: boolean;
  bounce: boolean;
}

export type BoardRow = Tile[] & { shaking?: boolean };
export type Board = BoardRow[];
export type KeyStates = Record<string, KeyState>;
export type Toast = { id: string; message: string; fading: boolean };
