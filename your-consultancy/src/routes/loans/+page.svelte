<script lang="ts">
  import PageHero from '$lib/components/PageHero.svelte';
  import Faq from '$lib/components/Faq.svelte';
  import { buildWaUrl } from '$lib/whatsapp';
  let { data } = $props();
  const l = $derived(data.content.LOANS), g = $derived(data.content.GLOBAL);
  const icons = ['⌂', '▦', '▲', '⚒', '⇄'];
  const items = $derived([1, 2, 3, 4, 5].filter((n) => l[`P${n}_TITLE`]).map((n) => ({
    t: l[`P${n}_TITLE`], tag: l[`P${n}_TAG`], f: [1, 2, 3].map((b) => l[`P${n}_B${b}`]).filter(Boolean)
  })));
  const wa = (t: string) => buildWaUrl(g.WHATSAPP_NUMBER, `Hello ${g.BRAND}, I'd like to enquire about a ${t} in Chennai.`) ?? '#';
</script>
<PageHero badge={l.BADGE} title={l.TITLE} sub={l.SUB} />
<section class="sec"><div class="wrap"><div class="grid g3" style="margin:0">
  {#each items as it, i}<div class="card lc"><div style="display:flex;gap:10px;align-items:center"><span class="ico">{icons[i]}</span><div><h2 style="margin:0;font-size:18px">{it.t}</h2><p>{it.tag}</p></div></div>
    <ul class="feat" style="margin-top:14px">{#each it.f as x}<li>{x}</li>{/each}</ul>
    <a class="btn wa" style="display:block" href={wa(it.t)} target="_blank" rel="noopener noreferrer">{l.WA_LABEL}</a></div>{/each}
  <div class="card dark" style="display:flex;flex-direction:column;gap:10px"><h3 style="font-size:20px">{l.HELP_TITLE}</h3><p style="color:#c6d2e8;flex:1">{l.HELP_SUB}</p>
    <a class="btn gold" href="/#emi-calculator">{l.HELP_BTN1}</a><a class="btn ghost" href="/contact-us">{g.CTA_BOOK}</a></div>
</div></div></section>
<Faq items={data.faqs} title={l.FAQ_TITLE ?? g.FAQ_TITLE} sub={l.FAQ_SUB ?? g.FAQ_SUB} />
