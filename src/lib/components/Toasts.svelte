<script lang="ts">
  import type { Toast } from '$lib/game/types';

  export let toasts: Toast[] = [];
</script>

<div id="toast-container">
  {#each toasts as toast (toast.id)}
    <div class="toast" class:fade-out={toast.fading}>{toast.message}</div>
  {/each}
</div>
