<script lang="ts">
  import type { GuessEntry, Stats } from '$lib/game/types';

  export let open = false;
  export let stats: Stats;
  export let gameOver = false;
  export let won = false;
  export let guesses: GuessEntry[] = [];
  export let timerText = '';
  export let onClose: () => void;
  export let onShare: () => void;

  $: winPct = stats.played ? Math.round((stats.wins / stats.played) * 100) : 0;
  $: maxDistribution = Math.max(...stats.distribution, 1);

  function closeFromBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) onClose();
  }
</script>

<div
  id="stats-modal"
  class="modal"
  class:hidden={!open}
  role="dialog"
  aria-modal="true"
  tabindex="-1"
  on:click={closeFromBackdrop}
  on:keydown={(event) => event.key === 'Escape' && onClose()}
>
  <div class="modal-content">
    <button class="modal-close" on:click={onClose}>&times;</button>
    <h2>Statistics</h2>
    <div id="stats-grid">
      <div class="stat"><span id="stat-played">{stats.played}</span><!-- svelte-ignore a11y_label_has_associated_control --><label>Played</label></div>
      <div class="stat"><span id="stat-win-pct">{winPct}</span><!-- svelte-ignore a11y_label_has_associated_control --><label>Win %</label></div>
      <div class="stat"><span id="stat-streak">{stats.streak}</span><!-- svelte-ignore a11y_label_has_associated_control --><label>Current Streak</label></div>
      <div class="stat"><span id="stat-max-streak">{stats.maxStreak}</span><!-- svelte-ignore a11y_label_has_associated_control --><label>Max Streak</label></div>
    </div>
    <h3>Guess Distribution</h3>
    <div id="guess-distribution">
      {#each stats.distribution as count, index}
        <div class="dist-row">
          <span class="dist-num">{index + 1}</span>
          <div
            class="dist-bar"
            class:highlight={gameOver && won && guesses.length === index + 1}
            style={`width: ${Math.max((count / maxDistribution) * 100, 8)}%`}
          >
            {count}
          </div>
        </div>
      {/each}
    </div>
    <div id="share-section" class:hidden={!gameOver}>
      <div id="next-puzzle-timer">{timerText}</div>
      <button id="share-btn" on:click={onShare}>Share</button>
    </div>
  </div>
</div>
