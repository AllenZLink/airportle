import type { GuessEntry, SavedGameState, Stats } from './types';

export function defaultStats(): Stats {
  return {
    played: 0,
    wins: 0,
    streak: 0,
    maxStreak: 0,
    distribution: [0, 0, 0, 0, 0, 0]
  };
}

export function getStats(): Stats {
  try {
    const saved = localStorage.getItem('airportle-stats');
    return saved ? JSON.parse(saved) : defaultStats();
  } catch {
    return defaultStats();
  }
}

export function saveStats(stats: Stats): void {
  localStorage.setItem('airportle-stats', JSON.stringify(stats));
}

export function saveGameState({
  won,
  guesses,
  answer,
  dayIndex,
  stats
}: {
  won: boolean;
  guesses: GuessEntry[];
  answer: string;
  dayIndex: number;
  stats: Stats;
}): Stats {
  const nextStats = { ...stats, distribution: [...stats.distribution] };
  nextStats.played += 1;

  if (won) {
    nextStats.wins += 1;
    nextStats.streak += 1;
    nextStats.maxStreak = Math.max(nextStats.maxStreak, nextStats.streak);
    nextStats.distribution[guesses.length - 1] += 1;
  } else {
    nextStats.streak = 0;
  }

  saveStats(nextStats);
  localStorage.setItem(
    'airportle-day',
    JSON.stringify({
      dayIndex,
      guesses: guesses.map((entry) => ({ guess: entry.guess, result: entry.result })),
      won,
      answer
    })
  );

  return nextStats;
}

export function loadGameState(dayIndex: number): SavedGameState | null {
  try {
    const raw = localStorage.getItem('airportle-day');
    if (!raw) return null;
    const saved = JSON.parse(raw) as SavedGameState;
    if (!saved || saved.dayIndex !== dayIndex) return null;
    return saved;
  } catch {
    return null;
  }
}
