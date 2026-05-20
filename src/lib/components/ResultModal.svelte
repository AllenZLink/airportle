<script lang="ts">
  import type { Airport } from '$lib/game/types';

  export let open = false;
  export let won = false;
  export let answer = '';
  export let todayAnswer: Airport;
  export let onClose: () => void;
  export let onShare: () => void;

  $: location = [todayAnswer?.city, todayAnswer?.country].filter(Boolean).join(', ');
  $: airportText = open ? (location ? `${todayAnswer?.name} — ${location}` : todayAnswer?.name) : '';
  $: titleText = open ? (won ? 'You got it!' : `The answer was ${answer}`) : '';

  function closeFromBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) onClose();
  }
</script>

<div
  id="result-modal"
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
    <h2 id="result-title">{titleText}</h2>
    <p id="result-airport">{airportText}</p>
    <button id="result-share-btn" on:click={onShare}>Share</button>
  </div>
</div>
