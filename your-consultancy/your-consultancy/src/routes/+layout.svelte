<script lang="ts">
  import '../app.css';
  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import { safeUrl } from '$lib/whatsapp';
  let { data, children } = $props();
  const g = $derived(data.content.GLOBAL);
  const s = $derived(data.seo);
  const wa = $derived(safeUrl(`https://wa.me/${g.WHATSAPP_NUMBER.replace(/\D/g, '')}`));
  const tel = $derived(safeUrl('tel:' + g.PHONE.replace(/[^\d+]/g, '')));
  const ld = $derived(s.jsonLd ? `<script type="application/ld+json">${s.jsonLd}<\/script>` : '');
</script>
<svelte:head>
  <title>{s.title}</title>
  <meta name="description" content={s.description} />
  <meta name="robots" content={s.robots} />
  <link rel="canonical" href={s.canonical} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={g.BRAND} />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:title" content={s.title} />
  <meta property="og:description" content={s.description} />
  <meta property="og:url" content={s.canonical} />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content={s.title} />
  <meta name="twitter:description" content={s.description} />
  {@html ld}
</svelte:head>
<Header brand={g.BRAND} cta={g.CTA_BOOK} />
<main>{@render children()}</main>
<Footer {g} />
<div class="float"><a href={tel} aria-label="Call us">✆</a><a class="w" href={wa} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">✉</a></div>
