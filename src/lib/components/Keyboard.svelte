<script lang="ts">
  import type { KeyStates } from '$lib/game/types';

  export let keyStates: KeyStates = {};
  export let onKey: (key: string) => void;

  const rows: string[][] = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Enter', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'Backspace']
  ];

  function labelFor(key: string): string {
    if (key === 'Backspace') return '⌫';
    return key;
  }
</script>

<div id="keyboard">
  {#each rows as row}
    <div class="kb-row">
      {#each row as key}
        <button
          data-key={key}
          class:wide-key={key === 'Enter' || key === 'Backspace'}
          class:correct={keyStates[key] === 'correct'}
          class:present={keyStates[key] === 'present'}
          class:absent={keyStates[key] === 'absent'}
          aria-label={key === 'Enter' ? 'Enter' : undefined}
          on:click={() => onKey(key)}
        >
          {#if key === 'Enter'}
            <svg class="key-icon" aria-hidden="true" viewBox="0 0 24 24">
              <path
                d="M19 6v4.75c0 1.24-1.01 2.25-2.25 2.25H7.83l3.58 3.59L10 18l-6-6 6-6 1.41 1.41L7.83 11h8.92c.14 0 .25-.11.25-.25V6h2Z"
              />
            </svg>
          {:else}
            {labelFor(key)}
          {/if}
        </button>
      {/each}
    </div>
  {/each}
</div>
