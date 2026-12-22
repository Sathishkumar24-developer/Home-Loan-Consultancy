<script lang="ts">
  import { page } from '$app/state';
  let { brand, cta }: { brand: string; cta: string } = $props();
  let open = $state(false);
  const links = [['/', 'Home'], ['/about-us', 'About'], ['/loans', 'Loans'], ['/#emi-calculator', 'EMI Calculator'], ['/contact-us', 'Contact']];
</script>
<header class="hdr"><div class="wrap row">
  <a href="/" class="logo"><span class="mark">⌂</span>{brand}</a>
  <button class="burger" aria-label="Toggle menu" aria-expanded={open} onclick={() => (open = !open)}>☰</button>
  <nav class:open aria-label="Main">{#each links as [h, l]}<a href={h} class:act={page.url.pathname === h} onclick={() => (open = false)}>{l}</a>{/each}</nav>
  <a class="btn gold" href="/contact-us">{cta}</a>
</div></header>
