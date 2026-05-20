<script lang="ts">
  import type { Board } from '$lib/game/types';

  export let board: Board;
</script>

<div id="board">
  {#each board as row, rowIndex}
    <div class="row" class:shake={row.shaking} data-row={rowIndex}>
      {#each row as tile, colIndex}
        <div
          class="tile"
          class:filled={tile.filled}
          class:flip={tile.flip}
          class:bounce={tile.bounce}
          class:correct={tile.state === 'correct'}
          class:present={tile.state === 'present'}
          class:absent={tile.state === 'absent'}
          data-row={rowIndex}
          data-col={colIndex}
        >
          {tile.letter}
        </div>
      {/each}
    </div>
  {/each}
</div>
