<script lang="ts">
  import PageContent from '$lib/components/PageContent.svelte';
  import copy from '$lib/content/terms-of-service.json';
</script>

<PageContent
  metaTitle={copy.meta.title}
  metaDescription={copy.meta.description}
  path={copy.meta.path}
  updatedAt={copy.meta.updatedAt}
  h1={copy.h1}
  intro={copy.intro}
  sections={copy.sections}
/>
