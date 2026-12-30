<script lang="ts">
  import PageHero from '$lib/components/PageHero.svelte';
  import Faq from '$lib/components/Faq.svelte';
  import { list } from '$lib/content';
  import { safeUrl } from '$lib/whatsapp';
  let { data } = $props();
  const a = $derived(data.content.ABOUT), g = $derived(data.content.GLOBAL);
  const maps = (q: string) => safeUrl('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q ?? ''));
  const hl = $derived(list(a, 'HL', ['TITLE', 'DESC'] as const));
  const vals = $derived(list(a, 'VALUE', ['TITLE', 'DESC'] as const));
</script>
<PageHero badge={a.BADGE} title={a.TITLE} sub={a.SUB} />
<section class="sec"><div class="wrap cg" style="align-items:center">
  <div class="card" style="padding:0;overflow:hidden"><div class="vis"><span class="mark">⌂</span><h2>{a.VISUAL_TITLE}</h2><p>{a.VISUAL_SUB}</p><p class="facts">{a.VISUAL_FACTS}</p></div></div>
  <div><h2 class="t">{a.STORY_TITLE}</h2>
    <p class="sub">{a.STORY_1}</p><p class="sub">{a.STORY_2}</p>
    <div class="grid g2">{#each hl as x}<div class="card"><h3>{x.TITLE}</h3><p>{x.DESC}</p></div>{/each}</div>
    <a class="btn gold" style="margin-top:20px" href="/contact-us">{a.STORY_CTA}</a></div>
</div></section>
<section class="dark" style="padding:40px 0"><div class="wrap grid g4" style="margin:0 auto">{#each [1, 2, 3, 4] as n}<div class="stat"><b>{a[`STAT_${n}_VALUE`]}</b>{a[`STAT_${n}_LABEL`]}</div>{/each}</div></section>
<section class="sec"><div class="wrap"><h2 class="t">{a.OFFICES_TITLE}</h2><p class="sub">{a.OFFICES_SUB}</p>
  <div class="grid g2">{#each [[g.HEAD_OFFICE_LABEL, g.ADDRESS], [g.BRANCH_OFFICE_LABEL, g.BRANCH_ADDRESS]] as [label, addr]}
    <div class="card"><span class="badge" style="background:#fdf0d4;color:#b4790a;margin-bottom:10px">{label}</span><h3 style="margin:0 0 6px">{g.BRAND}</h3><p style="font-size:14px;color:var(--ink)">{addr}</p>
      <p style="margin-top:8px">{g.PHONE} • {g.HOURS}</p>
      <a href={maps(addr)} target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:10px;font-size:13px;font-weight:600"><u>{a.OFFICES_MAP_BTN}</u></a></div>{/each}</div></div></section>
<section class="sec alt"><div class="wrap grid g2" style="margin-top:0"><div class="card"><h2 class="t" style="font-size:22px">{a.MISSION_TITLE}</h2><p class="sub">{a.MISSION}</p></div><div class="card"><h2 class="t" style="font-size:22px">{a.VISION_TITLE}</h2><p class="sub">{a.VISION}</p></div></div></section>
<section class="sec"><div class="wrap"><h2 class="t">{a.VALUES_TITLE}</h2><p class="sub">{a.VALUES_SUB}</p>
  <div class="grid g4">{#each vals as v}<div class="card" style="background:#f9fafc"><h3>{v.TITLE}</h3><p>{v.DESC}</p></div>{/each}</div></div></section>
<Faq items={data.faqs} title={a.FAQ_TITLE ?? g.FAQ_TITLE} sub={a.FAQ_SUB ?? g.FAQ_SUB} />
