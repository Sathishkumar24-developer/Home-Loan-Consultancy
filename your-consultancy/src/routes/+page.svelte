<script lang="ts">
  import Faq from '$lib/components/Faq.svelte';
  import Slider from '$lib/components/Slider.svelte';
  import { calcEmi, inr } from '$lib/emi';
  import { list } from '$lib/content';
  import { buildWaUrl } from '$lib/whatsapp';
  let { data } = $props();
  const h = $derived(data.content.HOME), g = $derived(data.content.GLOBAL);
  let amt = $state(3000000), rate = $state(8.5), yrs = $state(20);
  const r = $derived(calcEmi(amt, rate, yrs));
  const waCta = $derived(buildWaUrl(g.WHATSAPP_NUMBER, h.CTA_WHATSAPP_TEXT ?? '') ?? '#');
  const icons = ['⌂', '▦', '▲', '⚒', '⇄'], whyIcons = ['★', 'ϟ', '◈', '✆'];
  const loans = $derived(list(h, 'LOAN', ['TITLE', 'DESC'] as const));
  const why = $derived(list(h, 'WHY', ['TITLE', 'DESC'] as const));
  const steps = $derived(list(h, 'STEP', ['TITLE', 'DESC'] as const));
  const tm = $derived(list(h, 'TESTIMONIAL', ['QUOTE', 'NAME', 'META'] as const, 3));
</script>
<section class="dark hero"><div class="wrap hero-g">
  <div><span class="badge">{h.HERO_BADGE}</span><h1 class="pre">{h.HERO_TITLE}</h1><p class="sub">{h.HERO_SUB}</p>
    <div class="btns"><a class="btn gold" href="/contact-us">{g.CTA_BOOK}</a><a class="btn ghost" href="/emi-calculator">{h.HERO_CTA2}</a></div></div>
  <div>{#each [1, 2, 3] as n}<div class="stat"><b>{h[`STAT_${n}_VALUE`]}</b>{h[`STAT_${n}_LABEL`]}</div>{/each}</div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="lh"><div><h2 class="t">{h.LOANS_TITLE}</h2><p class="sub">{h.LOANS_SUB}</p></div><a href="/loans">{h.LOANS_LINK}</a></div>
  <div class="grid g5">{#each loans as l, i}<div class="card"><span class="ico">{icons[i]}</span><h3>{l.TITLE}</h3><p>{l.DESC}</p></div>{/each}</div>
</div></section>

<section class="sec alt"><div class="wrap est">
  <div class="card" style="padding:28px"><h2 style="font-size:20px">{h.EMI_TITLE}</h2><p class="sub" style="font-size:13px">{h.EMI_SUB}</p>
    <Slider label={h.EMI_LABEL_AMOUNT} bind:value={amt} min={500000} max={20000000} step={100000} fmt={inr} />
    <Slider label={h.EMI_LABEL_RATE} bind:value={rate} min={6.5} max={14} step={0.1} fmt={(n: number) => n.toFixed(1) + '% p.a.'} />
    <Slider label={h.EMI_LABEL_TENURE} bind:value={yrs} min={1} max={30} step={1} fmt={(n: number) => n + ' years'} /></div>
  <div class="res"><small>{h.EMI_OUT_EMI}</small><div class="big">{inr(r.emi)}</div>
    <div class="two" style="margin:16px 0"><div><small>{h.EMI_OUT_INTEREST}</small><br /><b>{inr(r.interest)}</b></div><div><small>{h.EMI_OUT_TOTAL}</small><br /><b>{inr(r.total)}</b></div></div>
    <a class="btn gold" style="display:block" href="/emi-calculator">{h.EMI_CTA}</a></div>
</div></section>

<section class="sec"><div class="wrap"><h2 class="t">{h.WHY_TITLE}</h2><p class="sub">{h.WHY_SUB}</p>
  <div class="grid g4">{#each why as w, i}<div class="card" style="background:#f9fafc"><span class="ico">{whyIcons[i]}</span><h3>{w.TITLE}</h3><p>{w.DESC}</p></div>{/each}</div></div></section>

<section class="sec alt"><div class="wrap"><h2 class="t">{h.STEPS_TITLE}</h2><p class="sub">{h.STEPS_SUB}</p>
  <div class="grid g4">{#each steps as s, i}<div class="card"><span class="badge" style="background:#fdf0d4;color:#b4790a">Step {i + 1}</span><h3>{s.TITLE}</h3><p>{s.DESC}</p></div>{/each}</div></div></section>

{#if tm.length}
<section class="sec"><div class="wrap"><h2 class="t">{h.TESTIMONIALS_TITLE}</h2><p class="sub">{h.TESTIMONIALS_SUB}</p>
  <div class="grid g3">{#each tm as t}<div class="card quote"><p>“{t.QUOTE}”</p><hr /><b style="font-size:14px">{t.NAME}</b><br /><small>{t.META}</small></div>{/each}</div></div></section>
{/if}

<section class="dark"><div class="wrap cta"><div><h2>{h.CTA_TITLE}</h2><p class="sub">{h.CTA_SUB}</p></div>
  <div class="btns"><a class="btn gold" href="/contact-us">{g.CTA_BOOK}</a><a class="btn wa" href={waCta} target="_blank" rel="noopener noreferrer">{h.CTA_WHATSAPP_LABEL}</a></div></div></section>
<Faq items={data.faqs} title={h.FAQ_TITLE ?? g.FAQ_TITLE} sub={h.FAQ_SUB ?? g.FAQ_SUB} />
