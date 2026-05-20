<script lang="ts">
  export let open = false;
  export let onClose: () => void;

  function closeFromBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) onClose();
  }
</script>

<div
  id="help-modal"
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
    <h2>How to Play</h2>
    <p>Guess the <strong>IATA airport code</strong> in 6 tries.</p>
    <p>Each guess must be a 3-letter code. Press Enter to submit.</p>
    <p>After each guess, the tiles will change color:</p>
    <div class="example-row">
      <div class="example-tile correct">L</div>
      <div class="example-tile">A</div>
      <div class="example-tile">X</div>
    </div>
    <p><strong class="green-text">Green</strong> — correct letter, correct position.</p>
    <div class="example-row">
      <div class="example-tile">J</div>
      <div class="example-tile present">F</div>
      <div class="example-tile">K</div>
    </div>
    <p><strong class="yellow-text">Yellow</strong> — correct letter, wrong position.</p>
    <div class="example-row">
      <div class="example-tile absent">S</div>
      <div class="example-tile">F</div>
      <div class="example-tile">O</div>
    </div>
    <p><strong class="gray-text">Gray</strong> — letter not in the code.</p>
    <p>A new airport code is available each day!</p>
  </div>
</div>
