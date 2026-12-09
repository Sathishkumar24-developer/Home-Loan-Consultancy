<script lang="ts">
  import PageHero from '$lib/components/PageHero.svelte';
  import Faq from '$lib/components/Faq.svelte';
  import { buildWaUrl } from '$lib/whatsapp';
  let { data } = $props();
  const l = $derived(data.content.LOANS), g = $derived(data.content.GLOBAL);
  const items = [
    ['HOME', 'Home Loan', 'New, resale & under-construction', ['Up to 90% property value funding for loans under Rs. 30 Lakh', 'Repo-linked floating rates with zero prepayment penalty', 'Tax deductions under Section 80C and Section 24(b)']],
    ['PLOT', 'Plot Loan', 'Residential NA & authority plots', ['Up to 75% funding on approved residential plot purchases', 'Option to combine with a construction loan later', 'Complete title search and NA/RERA verification support']],
    ['BALANCE', 'Balance Transfer', 'Refinance at lower bank rates', ['Reduce your EMI or shorten your remaining loan tenure', 'Zero foreclosure fee on floating-rate individual loans', 'Seamless LOD & original document handover between banks']],
    ['TOPUP', 'Top-up Loan', 'Extra funds over existing loan', ['Significantly cheaper than personal loans or credit cards', 'Use for home renovation, interiors, education, or medical needs', 'Minimal extra paperwork when bundled with Balance Transfer']],
    ['CONSTRUCTION', 'Construction Loan', 'Build on an already owned plot', ['Stage-wise disbursement aligned with your architect’s plan', 'Pay interest only on the disbursed amount during construction', 'Covers civil work, finishing, and approved plan extensions']]
  ] as const;
  const wa = (t: string) => buildWaUrl(g.WHATSAPP_NUMBER, `Hello ${g.BRAND}, I'd like to enquire about a ${t}.`) ?? '#';
</script>
<svelte:head><title>Loans – {g.BRAND}</title></svelte:head>
<PageHero badge={l.BADGE} title={l.TITLE} sub={l.SUB} />
<section class="sec"><div class="wrap"><div class="grid g3" style="margin:0">
  {#each items as [k, t, s, f]}<div class="card"><div style="display:flex;gap:10px;align-items:center"><span class="ico">⌂</span><div><h3 style="margin:0">{t}</h3><p>{s}</p></div></div>
    <div class="rate" style="margin-top:14px"><span>Interest Range<b>{l[`${k}_RANGE`]}</b></span><span>Max Tenure<b>{l[`${k}_TENURE`]}</b></span></div>
    <ul class="feat">{#each f as x}<li>{x}</li>{/each}</ul>
    <a class="btn wa" style="display:block" href={wa(t)} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a></div>{/each}
  <div class="card dark" style="display:flex;flex-direction:column;gap:10px"><h3 style="font-size:20px">{l.HELP_TITLE}</h3><p style="color:#c6d2e8;flex:1">{l.HELP_SUB}</p>
    <a class="btn gold" href="/emi-calculator">Calculate Your EMI</a><a class="btn ghost" href="/contact">{g.CTA_BOOK}</a></div>
</div></div></section>
<Faq items={data.faqs} title={g.FAQ_TITLE} sub={g.FAQ_SUB} />
