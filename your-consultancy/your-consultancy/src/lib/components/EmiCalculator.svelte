<script lang="ts">
  import Slider from './Slider.svelte';
  import { calcEmi, clamp, inr } from '$lib/emi';
  let { title, sub, e }: { title: string; sub: string; e: Record<string, string> } = $props();
  // svelte-ignore state_referenced_locally
  let amt = $state(clamp(Number(e.DEFAULT_AMOUNT), 500000, 20000000));
  // svelte-ignore state_referenced_locally
  let rate = $state(clamp(Number(e.DEFAULT_RATE), 6.5, 14));
  // svelte-ignore state_referenced_locally
  let yrs = $state(clamp(Number(e.DEFAULT_YEARS), 1, 30));
  const r = $derived(calcEmi(clamp(amt, 500000, 20000000), clamp(rate, 6.5, 14), clamp(yrs, 1, 30)));
</script>
<section class="sec alt" id="emi-calculator"><div class="wrap">
  <h2 class="t">{title}</h2><p class="sub">{sub}</p>
  <div class="est" style="margin-top:28px">
    <div class="card" style="padding:28px">
      <label for="emi-a">{e.LABEL_AMOUNT}</label>
      <input id="emi-a" type="number" inputmode="numeric" min="500000" max="20000000" step="100000" bind:value={amt} onchange={() => (amt = clamp(amt, 500000, 20000000))} />
      <Slider label={e.LABEL_AMOUNT} hint={e.HINT_AMOUNT} bind:value={amt} min={500000} max={20000000} step={100000} fmt={inr} />
      <label for="emi-r">{e.LABEL_RATE}</label>
      <input id="emi-r" type="number" inputmode="decimal" min="6.5" max="14" step="0.1" bind:value={rate} onchange={() => (rate = clamp(rate, 6.5, 14))} />
      <Slider label={e.LABEL_RATE} hint={e.HINT_RATE} bind:value={rate} min={6.5} max={14} step={0.1} fmt={(n: number) => n.toFixed(1) + '%'} />
      <label for="emi-y">{e.LABEL_TENURE}</label>
      <input id="emi-y" type="number" inputmode="numeric" min="1" max="30" step="1" bind:value={yrs} onchange={() => (yrs = clamp(Math.round(yrs), 1, 30))} />
      <Slider label={e.LABEL_TENURE} hint={e.HINT_TENURE} bind:value={yrs} min={1} max={30} step={1} fmt={(n: number) => n + ' Years'} />
    </div>
    <div class="res"><small>{e.OUT_EMI}</small><div class="big" aria-live="polite">{inr(r.emi)}</div>
      <a class="btn gold" style="display:block;margin-top:20px" href="/contact-us">{e.CTA}</a></div>
  </div>
</div></section>
