<script lang="ts">
  type FaqItem = {
    question: string;
    answer: string;
  };

  export let title: string;
  export let description: string;
  export let path: string;
  export let updatedAt: string;
  export let h1: string;
  export let faqItems: FaqItem[] = [];

  const siteUrl = 'https://www.airportle.net';
  $: canonical = `${siteUrl}${path === '/' ? '/' : path}`;
  $: breadcrumbs = path === '/'
    ? [{ name: 'Home', item: `${siteUrl}/` }]
    : [
        { name: 'Home', item: `${siteUrl}/` },
        { name: h1, item: canonical }
      ];

  $: jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: 'Airportle',
        url: `${siteUrl}/`,
        description
      },
      {
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: title,
        headline: h1,
        description,
        isPartOf: { '@id': `${siteUrl}/#website` },
        dateModified: updatedAt,
        inLanguage: 'en'
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonical}#breadcrumb`,
        itemListElement: breadcrumbs.map((breadcrumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: breadcrumb.name,
          item: breadcrumb.item
        }))
      },
      ...(faqItems.length
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${canonical}#faq`,
              mainEntity: faqItems.map((item) => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: item.answer
                }
              }))
            }
          ]
        : [])
    ]
  });
  $: jsonLdScript = `<script type="application/ld+json">${jsonLd.replace(/</g, '\\u003c')}</scr` + 'ipt>';
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={canonical} />
  <link rel="canonical" href={canonical} />
  <meta name="last-modified" content={updatedAt} />
  {@html jsonLdScript}
</svelte:head>
