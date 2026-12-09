<script lang="ts">
  import PageHero from '$lib/components/PageHero.svelte';
  import Faq from '$lib/components/Faq.svelte';
  let { data } = $props();
  const a = $derived(data.content.ABOUT), g = $derived(data.content.GLOBAL);
  const vals = [['Bank-Neutral Advice', 'We recommend the lender that suits your profile and rate goal, never pushing a single bank.'], ['Complete Transparency', 'Every processing fee, stamp duty, and insurance option is disclosed upfront in writing.'], ['Speed with Accuracy', 'Thorough pre-submission checks eliminate back and forth queries and speed up sanctions.'], ['End-to-End Care', 'From eligibility calculation to final disbursement cheque, one dedicated advisor stays with you.']];
</script>
<svelte:head><title>About – {g.BRAND}</title></svelte:head>
<PageHero badge={a.BADGE} title={a.TITLE} sub={a.SUB} />
<section class="sec"><div class="wrap cg" style="align-items:center">
  <div class="card" style="padding:0;overflow:hidden"><div class="map" style="height:360px;font-size:64px;background:#13305e;color:var(--gold)">{(a.FOUNDER_NAME ?? '').split(' ').map((w) => w[0]).join('')}</div>
    <div style="padding:14px"><b>{a.FOUNDER_NAME}</b><p>{a.FOUNDER_ROLE}</p></div></div>
  <div><h2 class="t">Personalised guidance backed by real credit-desk experience</h2>
    <p class="sub">Before founding {g.BRAND} in 2016, Arvind spent over a decade leading retail mortgage credit teams at premier private and public sector banks in Mumbai and Pune. He saw first-hand how salaried professionals and business owners often overpaid on interest rates or faced avoidable rejections simply because their files were submitted to the wrong bank.</p>
    <div class="grid g2"><div class="card"><h3>Direct Bank Desk Access</h3><p>Dedicated relationship managers across 15+ PSU & private lenders.</p></div><div class="card"><h3>Legal & Technical Clarity</h3><p>Upfront property title & society NOC checks before you pay booking amounts.</p></div></div>
    <a class="btn gold" style="margin-top:20px" href="/contact">Schedule a 1-on-1 Consultation</a></div>
</div></section>
<section class="dark" style="padding:40px 0"><div class="wrap grid g4" style="margin:0 auto">{#each [1, 2, 3, 4] as n}<div class="stat"><b>{a[`STAT_${n}_VALUE`]}</b>{a[`STAT_${n}_LABEL`]}</div>{/each}</div></section>
<section class="sec alt"><div class="wrap grid g2" style="margin-top:0"><div class="card"><h2 class="t" style="font-size:22px">Our Mission</h2><p class="sub">{a.MISSION}</p></div><div class="card"><h2 class="t" style="font-size:22px">Our Vision</h2><p class="sub">{a.VISION}</p></div></div></section>
<section class="sec"><div class="wrap"><h2 class="t">Our Core Values</h2><p class="sub">Every recommendation we make is anchored in four non-negotiable principles.</p>
  <div class="grid g4">{#each vals as [t, d]}<div class="card" style="background:#f9fafc"><h3>{t}</h3><p>{d}</p></div>{/each}</div></div></section>
<Faq items={data.faqs} title={g.FAQ_TITLE} sub={g.FAQ_SUB} />
