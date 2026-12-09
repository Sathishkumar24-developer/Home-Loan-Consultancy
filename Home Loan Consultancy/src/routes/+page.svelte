<script lang="ts">
  import Faq from '$lib/components/Faq.svelte';
  import Slider from '$lib/components/Slider.svelte';
  import { calcEmi, inr } from '$lib/emi';
  import { buildWaUrl } from '$lib/whatsapp';
  let { data } = $props();
  const h = $derived(data.content.HOME), g = $derived(data.content.GLOBAL);
  let amt = $state(3000000), rate = $state(8.5), yrs = $state(20);
  const r = $derived(calcEmi(amt, rate, yrs));
  const waCta = $derived(buildWaUrl(g.WHATSAPP_NUMBER, h.CTA_WHATSAPP_TEXT ?? '') ?? '#');
  const loans = [['⌂', 'Home Loan', 'For ready-to-move, resale, and under-construction homes up to 90% LTV.'], ['▲', 'Plot Loan', 'Financing for residential NA plots within municipal or development limits.'], ['⇄', 'Balance Transfer', 'Switch your high-rate loan to a lower-interest bank and save lakhs.'], ['＋', 'Top-up Loan', 'Additional funds for interiors or personal needs at home loan rates.'], ['⚒', 'Construction Loan', 'Stage-wise tranche disbursement for building your home on an owned plot.']];
  const why = [['%', 'Lowest Interest Rates', 'Side-by-side rate comparison across 15+ PSU and private banks so you never overpay.'], ['ϟ', 'Fast Sanction & Approval', 'Pre-vetted files and direct credit desk escalation cut approval time to 5–7 working days.'], ['▤', 'Doorstep Documentation', 'Dedicated case manager handles KYC, income proofs, legal valuation, and MODT coordination.'], ['◈', 'No Hidden Charges', '100% transparent advisory with zero consultancy fee for standard home loan applications.']];
  const steps = [['Enquire', 'Share your requirement via phone, WhatsApp, or form for a free eligibility check.'], ['Documents', 'We collect and verify your KYC, income, and property papers at your convenience.'], ['Bank approval', 'We submit to the best-fit bank, coordinate legal & technical checks, and secure sanction.'], ['Disbursement', 'Smooth agreement signing and timely cheque or RTGS release to the builder or seller.']];
  const banks = ['SBI Home Loans', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra', 'Bank of Baroda'];
  const tm = [['We were quoted 9.15% by our existing bank, but Your Consultancy got our Rs. 65 Lakh home loan sanctioned at 8.40% within 6 days without a single branch visit.', 'Rohan & Sneha Kulkarni', 'Home Loan • Pune'], ['As a self-employed architect, my previous application was delayed for weeks. Their team structured my ITRs cleanly and secured a smooth sanction.', 'Vikram Nair', 'Construction Loan • Bengaluru'], ['Transferred our 11-year-old loan and added a Rs. 12 Lakh top-up for home renovation. Our monthly outgo dropped while getting extra funds.', 'Priya Deshmukh', 'Balance Transfer + Top-up • Thane']];
</script>
<section class="dark hero"><div class="wrap hero-g">
  <div><span class="badge">{h.HERO_BADGE}</span><h1 class="pre">{h.HERO_TITLE}</h1><p class="sub">{h.HERO_SUB}</p>
    <div class="btns"><a class="btn gold" href="/contact">{g.CTA_BOOK}</a><a class="btn ghost" href="/emi-calculator">EMI Calculator</a></div></div>
  <div>{#each [1, 2, 3] as n}<div class="stat"><b>{h[`STAT_${n}_VALUE`]}</b>{h[`STAT_${n}_LABEL`]}</div>{/each}</div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="lh"><div><h2 class="t">{h.LOANS_TITLE}</h2><p class="sub">{h.LOANS_SUB}</p></div><a href="/loans">Explore all loan details →</a></div>
  <div class="grid g5">{#each loans as [i, t, d]}<div class="card"><span class="ico">{i}</span><h3>{t}</h3><p>{d}</p></div>{/each}</div>
</div></section>

<section class="sec alt"><div class="wrap est">
  <div class="card" style="padding:28px"><h2 style="font-size:20px">{h.EMI_TITLE}</h2><p class="sub" style="font-size:13px">{h.EMI_SUB}</p>
    <Slider label="Loan Amount" bind:value={amt} min={500000} max={20000000} step={100000} fmt={inr} />
    <Slider label="Interest Rate" bind:value={rate} min={6.5} max={14} step={0.1} fmt={(n: number) => n.toFixed(1) + '% p.a.'} />
    <Slider label="Tenure" bind:value={yrs} min={1} max={30} step={1} fmt={(n: number) => n + ' years'} /></div>
  <div class="res"><small>Estimated Monthly EMI</small><div class="big">{inr(r.emi)}</div>
    <div class="two" style="margin:16px 0"><div><small>Total Interest</small><br /><b>{inr(r.interest)}</b></div><div><small>Total Payment</small><br /><b>{inr(r.total)}</b></div></div>
    <a class="btn gold" style="display:block" href="/emi-calculator">Open Full EMI Calculator</a></div>
</div></section>

<section class="sec"><div class="wrap"><h2 class="t">{h.WHY_TITLE}</h2><p class="sub">{h.WHY_SUB}</p>
  <div class="grid g4">{#each why as [i, t, d]}<div class="card" style="background:#f9fafc"><span class="ico">{i}</span><h3>{t}</h3><p>{d}</p></div>{/each}</div></div></section>

<section class="sec alt"><div class="wrap"><h2 class="t">{h.STEPS_TITLE}</h2><p class="sub">{h.STEPS_SUB}</p>
  <div class="grid g4">{#each steps as [t, d], i}<div class="card"><span class="badge" style="background:#fdf0d4;color:#b4790a">Step {i + 1}</span><h3>{t}</h3><p>{d}</p></div>{/each}</div></div></section>

<section class="sec" style="padding:40px 0"><div class="wrap ctr"><small>{h.PARTNERS_LABEL}</small><div class="chips">{#each banks as b}<span class="chip">{b}</span>{/each}</div></div></section>

<section class="sec alt"><div class="wrap"><h2 class="t">{h.TESTIMONIALS_TITLE}</h2><p class="sub">{h.TESTIMONIALS_SUB}</p>
  <div class="grid g3">{#each tm as [q, n, m]}<div class="card quote"><p>“{q}”</p><hr /><b style="font-size:14px">{n}</b><br /><small>{m}</small></div>{/each}</div></div></section>

<section class="dark"><div class="wrap cta"><div><h2>{h.CTA_TITLE}</h2><p class="sub">{h.CTA_SUB}</p></div>
  <div class="btns"><a class="btn gold" href="/contact">{g.CTA_BOOK}</a><a class="btn wa" href={waCta} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></div></div></section>
<Faq items={data.faqs} title={g.FAQ_TITLE} sub={g.FAQ_SUB} />
