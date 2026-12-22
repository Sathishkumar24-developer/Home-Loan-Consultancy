<script lang="ts">
  import { calcEmi, clamp, inr } from '$lib/emi';
  let { title, sub, e }: { title: string; sub: string; e: Record<string, string> } = $props();
  // svelte-ignore state_referenced_locally
  let amt = $state(clamp(Number(e.DEFAULT_AMOUNT), 500000, 20000000));
  // svelte-ignore state_referenced_locally
  let rate = $state(clamp(Number(e.DEFAULT_RATE), 6.5, 14));
  // svelte-ignore state_referenced_locally
  let yrs = $state(clamp(Number(e.DEFAULT_YEARS), 1, 30));
  const A = $derived(clamp(amt, 500000, 20000000)), R = $derived(clamp(rate, 6.5, 14)), Y = $derived(clamp(yrs, 1, 30));
  const r = $derived(calcEmi(A, R, Y));
  const ends = (s: string) => (s ?? '').split(/\s[–-]\s/);
</script>

<section class="emi" id="emi-calculator"><div class="wrap">
  <h2 class="t">{title}</h2><p class="sub">{sub}</p>
  <div class="box">
    <div class="inputs">
      <div class="row">
        <label for="emi-a">{e.LABEL_AMOUNT}</label>
        <input id="emi-a" class="num" type="number" inputmode="numeric" min="500000" max="20000000" step="100000" bind:value={amt} onchange={() => (amt = A)} />
        <input class="rng" type="range" min="500000" max="20000000" step="100000" bind:value={amt} aria-label={e.LABEL_AMOUNT} />
        <div class="rg"><span>{ends(e.HINT_AMOUNT)[0]}</span><span>{ends(e.HINT_AMOUNT)[1]}</span></div>
      </div>
      <div class="row">
        <label for="emi-r">{e.LABEL_RATE}</label>
        <output class="val" for="emi-r">{R.toFixed(1)}%</output>
        <input id="emi-r" class="rng" type="range" min="6.5" max="14" step="0.1" bind:value={rate} />
        <div class="rg"><span>{ends(e.HINT_RATE)[0]}</span><span>{ends(e.HINT_RATE)[1]}</span></div>
      </div>
      <div class="row">
        <label for="emi-y">{e.LABEL_TENURE}</label>
        <output class="val" for="emi-y">{Math.round(Y)} {Math.round(Y) === 1 ? 'Year' : 'Years'}</output>
        <input id="emi-y" class="rng" type="range" min="1" max="30" step="1" bind:value={yrs} />
        <div class="rg"><span>{ends(e.HINT_TENURE)[0]}</span><span>{ends(e.HINT_TENURE)[1]}</span></div>
      </div>
    </div>
    <div class="out">
      <small>{e.OUT_EMI}</small>
      <div class="big" aria-live="polite">{inr(r.emi)}</div>
      <p class="sum">{inr(A)} • {R.toFixed(1)}% • {Math.round(Y)} {Math.round(Y) === 1 ? 'Year' : 'Years'}</p>
      <a class="btn gold" href="/contact-us">{e.CTA}</a>
    </div>
  </div>
</div></section>

<style>
  .emi { background: var(--bg); padding: 32px 0; }
  .sub { margin-top: 4px; font-size: 14px; }
  .box { display: grid; grid-template-columns: 1.25fr 1fr; gap: 16px; margin-top: 18px; align-items: stretch; }
  .inputs { background: #fff; border: 1px solid var(--line); border-radius: 12px; padding: 18px 22px; display: grid; gap: 14px; }
  .row { display: grid; grid-template-columns: 1fr auto; gap: 6px 12px; align-items: center; }
  .row label { margin: 0; font-size: 13px; }
  .inputs .num { width: 150px; padding: 7px 10px; text-align: right; font-weight: 600; }
  .val { font-size: 15px; font-weight: 700; color: var(--navy); }
  .rng { grid-column: 1 / -1; width: 100%; margin: 0; height: 18px; accent-color: var(--gold); }
  .rg { grid-column: 1 / -1; display: flex; justify-content: space-between; font-size: 11px; color: var(--mut); }
  .out { background: var(--navy); color: #fff; border-radius: 12px; padding: 22px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; gap: 10px; }
  .out small { color: #c6d2e8; font-size: 13px; }
  .big { font-size: clamp(34px, 5vw, 46px); font-weight: 700; color: var(--gold); line-height: 1.1; }
  .sum { margin: 0; font-size: 13px; color: #c6d2e8; background: #13305e; border-radius: 99px; padding: 5px 14px; }
  .out .btn { width: 100%; max-width: 280px; margin-top: 6px; }
  @media (max-width: 800px) {
    .emi { padding: 20px 0; }
    .box { grid-template-columns: 1fr; gap: 12px; margin-top: 12px; }
    .out { order: -1; padding: 14px; gap: 6px; }
    .out .btn { padding: 9px 14px; margin-top: 2px; }
    .inputs { padding: 12px 14px; gap: 10px; }
    .inputs .num { width: 130px; padding: 6px 8px; }
  }
</style>
