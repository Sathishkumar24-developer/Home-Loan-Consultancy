<script lang="ts">
  import '../app.css';
  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import { safeUrl } from '$lib/whatsapp';
  let { data, children } = $props();
  const g = $derived(data.content.GLOBAL);
  const wa = $derived(safeUrl(`https://wa.me/${g.WHATSAPP_NUMBER.replace(/\D/g, '')}`));
  const tel = $derived(safeUrl('tel:' + g.PHONE.replace(/[^\d+]/g, '')));
</script>
<svelte:head><title>{g.BRAND} – Home Loan Advisory</title><meta name="description" content={g.FOOTER_TAGLINE} /></svelte:head>
<Header brand={g.BRAND} cta={g.CTA_BOOK} />
<main>{@render children()}</main>
<Footer {g} />
<div class="float"><a href={tel} aria-label="Call us">✆</a><a class="w" href={wa} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">✉</a></div>
