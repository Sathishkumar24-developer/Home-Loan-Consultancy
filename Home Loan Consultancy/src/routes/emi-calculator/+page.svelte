<script lang="ts">
  import PageHero from '$lib/components/PageHero.svelte';
  import Faq from '$lib/components/Faq.svelte';
  import Slider from '$lib/components/Slider.svelte';
  import { calcEmi, clamp, inr } from '$lib/emi';
  let { data } = $props();
  const e = $derived(data.content.EMI), g = $derived(data.content.GLOBAL);
  // svelte-ignore state_referenced_locally
  let amt = $state(clamp(Number(data.content.EMI.DEFAULT_AMOUNT), 500000, 20000000));
  // svelte-ignore state_referenced_locally
  let rate = $state(clamp(Number(data.content.EMI.DEFAULT_RATE), 6.5, 14));
  // svelte-ignore state_referenced_locally
  let yrs = $state(clamp(Number(data.content.EMI.DEFAULT_YEARS), 1, 30));
  const r = $derived(calcEmi(amt, rate, yrs));
  const pct = $derived(Math.round((r.interest / r.total) * 100));
</script>
<svelte:head><title>EMI Calculator – {g.BRAND}</title></svelte:head>
<PageHero badge={e.BADGE} title={e.TITLE} sub={e.SUB} />
<section class="sec"><div class="wrap est">
  <div class="card" style="padding:28px"><h2 style="font-size:22px">Enter Loan Details</h2><p class="sub" style="font-size:13px">Drag the sliders or type exact figures below.</p>
    <label for="a">Loan amount (Rs.)</label><input id="a" type="number" min="500000" max="20000000" bind:value={amt} onchange={() => (amt = clamp(amt, 500000, 20000000))} />
    <Slider label="Amount" bind:value={amt} min={500000} max={20000000} step={100000} fmt={inr} />
    <Slider label="Interest rate (% p.a.)" bind:value={rate} min={6.5} max={14} step={0.1} fmt={(n: number) => n.toFixed(1) + '%'} />
    <Slider label="Loan tenure (Years)" bind:value={yrs} min={1} max={30} step={1} fmt={(n: number) => n + ' Years'} /></div>
  <div class="res"><small>Monthly EMI</small><div class="big">{inr(r.emi)}</div>
    <div class="stat" style="display:flex;gap:20px;align-items:center;margin-top:16px"><div class="donut" style="background:conic-gradient(var(--gold) {pct}%, #dfe6f6 0)"><span>Interest<br />{pct}%</span></div>
      <div style="flex:1;font-size:14px"><p>Principal: <b>{inr(amt)}</b></p><p>Total Interest: <b style="color:var(--gold)">{inr(r.interest)}</b></p><p>Total Payment: <b>{inr(r.total)}</b></p></div></div>
    <a class="btn gold" style="display:block" href="/contact">Discuss with an expert</a></div>
</div></section>
<Faq items={data.faqs} title={g.FAQ_TITLE} sub={g.FAQ_SUB} />
