<script lang="ts">
  import type { Faq } from '$lib/server/parse-content';
  let { items, title, sub }: { items: Faq[]; title: string; sub: string } = $props();
</script>
{#if items.length}
<section class="sec alt" aria-labelledby="faq-heading"><div class="wrap faq">
  <h2 class="t ctr" id="faq-heading">{title}</h2><p class="sub ctr">{sub}</p>
  <div style="margin-top:24px">{#each items as f, i}<details name="faq" open={i === 0}><summary><h3>{f.q}</h3></summary><p>{f.a}</p></details>{/each}</div>
</div></section>
{/if}
