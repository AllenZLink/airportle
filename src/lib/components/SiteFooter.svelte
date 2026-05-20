<script lang="ts">
  import copy from '$lib/content/footer.json';
</script>

<footer class="site-footer">
  <nav class="footer-nav" aria-label="Footer navigation">
    {#each copy.navigation as item, index}
      {#if index > 0}
        <span aria-hidden="true">·</span>
      {/if}
      <a href={item.href} title={item.title}>{item.label}</a>
    {/each}
  </nav>
  <div class="footer-legal" id="privacy">
    {#each copy.legal as paragraph}
      <p>{paragraph}</p>
    {/each}
  </div>
</footer>
