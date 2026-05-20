<script lang="ts">
  import { onMount } from 'svelte';
  import Header from '$lib/components/Header.svelte';
  import copy from '$lib/content/home.json';
  import SeoHead from '$lib/components/SeoHead.svelte';
  import { base } from '$app/paths';
  import Board from '$lib/components/Board.svelte';
  import Keyboard from '$lib/components/Keyboard.svelte';
  import ContentSections from '$lib/components/ContentSections.svelte';
  import Toasts from '$lib/components/Toasts.svelte';
  import HelpModal from '$lib/components/HelpModal.svelte';
  import StatsModal from '$lib/components/StatsModal.svelte';
  import ResultModal from '$lib/components/ResultModal.svelte';
  import SiteFooter from '$lib/components/SiteFooter.svelte';
  import { MAX_GUESSES, WORD_LENGTH, evaluateGuess, getDayIndex, getTodayAnswer } from '$lib/game/logic';
  import { defaultStats, getStats, loadGameState, saveGameState as persistGameState } from '$lib/game/storage';
  import { shareResult } from '$lib/game/share';
  import type { Airport, Board as GameBoard, GuessEntry, KeyStates, SavedGameState, Stats, TileState, Toast } from '$lib/game/types';

  type AirportData = {
    ANSWERS: Airport[];
    VALID_GUESSES: string[];
  };

  let validSet = new Set<string>();
  let dataReady = false;
  let todayAnswer: Airport = { code: '', name: '' };
  let answer = '';
  let currentRow = 0;
  let currentCol = 0;
  let currentGuess = '';
  let gameOver = false;
  let revealing = false;
  let guesses: GuessEntry[] = [];
  let board: GameBoard = createEmptyBoard();
  let keyStates: KeyStates = {};
  let toasts: Toast[] = [];
  let stats: Stats = defaultStats();
  let helpOpen = false;
  let statsOpen = false;
  let resultOpen = false;
  let resultWon = false;
  let timerText = '';
  const helpSeenKey = 'airportle-help-seen';

  function createEmptyBoard(): GameBoard {
    return Array.from({ length: MAX_GUESSES }, () =>
      Array.from({ length: WORD_LENGTH }, () => ({
        letter: '',
        state: '',
        filled: false,
        flip: false,
        bounce: false
      })) as Board[number]
    );
  }

  function showToast(message: string, duration = 1500): void {
    const id = crypto.randomUUID();
    toasts = [...toasts, { id, message, fading: false }];
    setTimeout(() => {
      toasts = toasts.map((toast) => (toast.id === id ? { ...toast, fading: true } : toast));
      setTimeout(() => {
        toasts = toasts.filter((toast) => toast.id !== id);
      }, 300);
    }, duration);
  }

  function shakeRow(rowIndex: number): void {
    board[rowIndex].shaking = true;
    board = board;
    setTimeout(() => {
      board[rowIndex].shaking = false;
      board = board;
    }, 400);
  }

  function addLetter(letter: string): void {
    if (!dataReady || gameOver || revealing || currentCol >= WORD_LENGTH) return;
    board[currentRow][currentCol] = {
      ...board[currentRow][currentCol],
      letter,
      filled: true
    };
    currentGuess += letter;
    currentCol += 1;
    board = board;
  }

  function removeLetter(): void {
    if (gameOver || revealing || currentCol <= 0) return;
    currentCol -= 1;
    board[currentRow][currentCol] = {
      letter: '',
      state: '',
      filled: false,
      flip: false,
      bounce: false
    };
    currentGuess = currentGuess.slice(0, -1);
    board = board;
  }

  function submitGuess(): void {
    if (!dataReady) {
      showToast('Loading airport data');
      return;
    }
    if (gameOver || revealing) return;

    if (currentGuess.length < WORD_LENGTH) {
      shakeRow(currentRow);
      showToast('Not enough letters');
      return;
    }

    if (!validSet.has(currentGuess)) {
      shakeRow(currentRow);
      showToast('Not a valid airport code');
      return;
    }

    const result = evaluateGuess(currentGuess, answer);
    guesses = [...guesses, { guess: currentGuess, result }];
    revealRow(currentRow, currentGuess, result);
  }

  function revealRow(rowIndex: number, guess: string, result: TileState[]): void {
    revealing = true;

    result.forEach((state, index) => {
      setTimeout(() => {
        board[rowIndex][index].flip = true;
        board = board;
        setTimeout(() => {
          board[rowIndex][index].state = state;
          board = board;
        }, 250);
      }, index * 300);
    });

    const revealTime = WORD_LENGTH * 300 + 500;
    setTimeout(() => {
      updateKeyboard(guess, result);

      const won = result.every((state) => state === 'correct');
      if (won) {
        gameOver = true;
        resultWon = true;
        for (let index = 0; index < WORD_LENGTH; index += 1) {
          setTimeout(() => {
            board[rowIndex][index].bounce = true;
            board = board;
          }, index * 100);
        }
        setTimeout(() => {
          const messages = ['Genius!', 'Magnificent!', 'Impressive!', 'Splendid!', 'Great!', 'Phew!'];
          showToast(messages[rowIndex] || 'Nice!');
          saveGameState(true);
          setTimeout(() => {
            resultOpen = true;
          }, 1500);
        }, 400);
      } else if (rowIndex >= MAX_GUESSES - 1) {
        gameOver = true;
        resultWon = false;
        showToast(answer, 3000);
        saveGameState(false);
        setTimeout(() => {
          resultOpen = true;
        }, 2000);
      }

      currentRow += 1;
      currentCol = 0;
      currentGuess = '';
      revealing = false;
    }, revealTime);
  }

  function updateKeyboard(guess: string, result: TileState[]): void {
    const priority = { correct: 3, present: 2, absent: 1 };
    const nextStates = { ...keyStates };

    for (let index = 0; index < WORD_LENGTH; index += 1) {
      const key = guess[index];
      const nextState = result[index];
      const current = nextStates[key];

      if (!current || priority[nextState] > (priority[current] || 0)) {
        nextStates[key] = nextState;
      }
    }

    keyStates = nextStates;
  }

  function saveGameState(won: boolean): void {
    stats = persistGameState({
      won,
      guesses,
      answer,
      dayIndex: getDayIndex(),
      stats: getStats()
    });
  }

  function restoreGame(state: SavedGameState): void {
    gameOver = true;
    resultWon = state.won;
    guesses = state.guesses;
    currentRow = state.guesses.length;

    state.guesses.forEach((entry, rowIndex) => {
      for (let colIndex = 0; colIndex < WORD_LENGTH; colIndex += 1) {
        board[rowIndex][colIndex] = {
          letter: entry.guess[colIndex],
          state: entry.result[colIndex],
          filled: true,
          flip: false,
          bounce: false
        };
      }
      updateKeyboard(entry.guess, entry.result);
    });

    board = board;
  }

  function updateTimer(): void {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setHours(24, 0, 0, 0);
    const diff = tomorrow.getTime() - now.getTime();
    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    timerText = `Next puzzle in ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  function handleKey(key: string): void {
    if (key === 'Enter') submitGuess();
    else if (key === 'Backspace') removeLetter();
    else addLetter(key);
  }

  function handlePhysicalKey(event: KeyboardEvent): void {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === 'Enter') submitGuess();
    else if (event.key === 'Backspace') removeLetter();
    else if (/^[a-zA-Z]$/.test(event.key)) addLetter(event.key.toUpperCase());
  }

  function openStats(): void {
    stats = getStats();
    updateTimer();
    statsOpen = true;
  }

  function doShare(): void {
    shareResult({
      guesses,
      won: loadGameState(getDayIndex())?.won,
      dayIndex: getDayIndex(),
      showToast
    });
  }

  function openHelp(): void {
    helpOpen = true;
    localStorage.setItem(helpSeenKey, 'true');
  }

  function closeHelp(): void {
    helpOpen = false;
    localStorage.setItem(helpSeenKey, 'true');
  }

  onMount(() => {
    async function loadAirportData() {
      const response = await fetch(`${base}/airports.json`);
      if (!response.ok) throw new Error(`Airport data request failed: ${response.status}`);
      const { ANSWERS, VALID_GUESSES } = (await response.json()) as AirportData;
      validSet = new Set(VALID_GUESSES.map((code: string) => code.toUpperCase()));
      todayAnswer = getTodayAnswer(ANSWERS);
      answer = todayAnswer.code.toUpperCase();
      dataReady = true;

      const saved = loadGameState(getDayIndex());
      if (saved) {
        restoreGame(saved);
      } else if (!localStorage.getItem(helpSeenKey)) {
        setTimeout(() => {
          openHelp();
        }, 500);
      }
    }

    loadAirportData().catch(() => {
      showToast('Could not load airport data', 3000);
    });

    answer = todayAnswer.code.toUpperCase();
    stats = getStats();

    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    document.addEventListener('keydown', handlePhysicalKey);

    return () => {
      clearInterval(timer);
      document.removeEventListener('keydown', handlePhysicalKey);
    };
  });
</script>

<SeoHead
  title={copy.meta.title}
  description={copy.meta.description}
  path={copy.meta.path}
  updatedAt={copy.meta.updatedAt}
  h1={copy.h1}
  faqItems={copy.faq.items}
/>

<Header title={copy.h1} onHelp={openHelp} onStats={openStats} />

<main>
  <Board {board} />
  <Keyboard {keyStates} onKey={handleKey} />
</main>

<ContentSections />
<SiteFooter />

<Toasts {toasts} />

<HelpModal open={helpOpen} onClose={closeHelp} />

<StatsModal
  open={statsOpen}
  {stats}
  {gameOver}
  won={resultWon}
  {guesses}
  {timerText}
  onClose={() => (statsOpen = false)}
  onShare={doShare}
/>

<ResultModal
  open={resultOpen}
  won={resultWon}
  {answer}
  {todayAnswer}
  onClose={() => (resultOpen = false)}
  onShare={doShare}
/>
