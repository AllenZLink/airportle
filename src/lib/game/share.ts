import type { GuessEntry } from './types';

export function generateShareText({
  guesses,
  won,
  dayIndex
}: {
  guesses: GuessEntry[];
  won: boolean | undefined;
  dayIndex: number;
}): string {
  const dayNum = dayIndex + 1;
  const numGuesses = won ? guesses.length : 'X';
  let text = `Airportle #${dayNum} ${numGuesses}/6\nhttps://airportle.club\n\n`;

  for (const entry of guesses) {
    const line = entry.result
      .map((state) => (state === 'correct' ? '🟩' : state === 'present' ? '🟨' : '⬛'))
      .join('');
    text += `${line}\n`;
  }

  return text.trim();
}

export function copyToClipboard(text: string, showToast: (message: string) => void): void {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => showToast('Copied to clipboard!'));
  } else {
    showToast('Share not supported');
  }
}

export function shareResult({
  guesses,
  won,
  dayIndex,
  showToast
}: {
  guesses: GuessEntry[];
  won: boolean | undefined;
  dayIndex: number;
  showToast: (message: string) => void;
}): void {
  const text = generateShareText({ guesses, won, dayIndex });

  if (navigator.canShare && navigator.canShare({ text })) {
    navigator.share({ text }).catch(() => copyToClipboard(text, showToast));
  } else {
    copyToClipboard(text, showToast);
  }
}
