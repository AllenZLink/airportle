<script lang="ts">
  import SeoHead from '$lib/components/SeoHead.svelte';
  import footerCopy from '$lib/content/footer.json';

  type ContentSection = {
    heading: string;
    paragraphs: string[];
  };

  export let metaTitle: string;
  export let metaDescription: string;
  export let path: string;
  export let updatedAt: string;
  export let h1: string;
  export let intro = '';
  export let sections: ContentSection[] = [];
</script>

<SeoHead title={metaTitle} description={metaDescription} {path} {updatedAt} {h1} />

<article class="page-content">
  <div class="page-content-inner">
    <a class="back-home-link" href="/" title={footerCopy.backHome.title}>{footerCopy.backHome.label}</a>
    <h1>{h1}</h1>
    {#if intro}
      <p class="page-intro">{intro}</p>
    {/if}

    {#each sections as section}
      <section class="page-section">
        <h2>{section.heading}</h2>
        {#each section.paragraphs as paragraph}
          <p>{paragraph}</p>
        {/each}
      </section>
    {/each}
  </div>
</article>
