import type { Airport, TileState } from './types';

export const MAX_GUESSES = 6;
export const WORD_LENGTH = 3;

export function getDayIndex(): number {
  const epoch = new Date(2026, 3, 2);
  const now = new Date();
  const msPerDay = 86400000;
  return Math.floor((now.setHours(0, 0, 0, 0) - epoch.setHours(0, 0, 0, 0)) / msPerDay);
}

export function mulberry32(seed: number): () => number {
  return function random(): number {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle<T>(items: T[], seed: number): T[] {
  const copy = [...items];
  const rng = mulberry32(seed);

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(rng() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }

  return copy;
}

export function getTodayAnswer(answers: Airport[]): Airport {
  const dayIndex = getDayIndex();
  const cycle = Math.floor(dayIndex / answers.length);
  const posInCycle = dayIndex % answers.length;
  const shuffled = seededShuffle(answers, cycle);
  return shuffled[posInCycle];
}

export function evaluateGuess(guess: string, target: string): TileState[] {
  const result: TileState[] = ['absent', 'absent', 'absent'];
  const targetLetters = target.split('');
  const guessLetters = guess.split('');
  const used = [false, false, false];

  for (let index = 0; index < WORD_LENGTH; index += 1) {
    if (guessLetters[index] === targetLetters[index]) {
      result[index] = 'correct';
      used[index] = true;
    }
  }

  for (let index = 0; index < WORD_LENGTH; index += 1) {
    if (result[index] === 'correct') continue;

    for (let targetIndex = 0; targetIndex < WORD_LENGTH; targetIndex += 1) {
      if (!used[targetIndex] && guessLetters[index] === targetLetters[targetIndex]) {
        result[index] = 'present';
        used[targetIndex] = true;
        break;
      }
    }
  }

  return result;
}
