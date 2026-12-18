<script lang="ts">
  import PageHero from '$lib/components/PageHero.svelte';
  import Faq from '$lib/components/Faq.svelte';
  import ContactForm from '$lib/components/ContactForm.svelte';
  import { safeUrl } from '$lib/whatsapp';
  let { data } = $props();
  const c = $derived(data.content.CONTACT), g = $derived(data.content.GLOBAL);
  const maps = $derived(safeUrl('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(g.ADDRESS ?? '')));
</script>
<PageHero badge={c.BADGE} title={c.TITLE} sub={c.SUB} />
<section class="sec"><div class="wrap cg">
  <ContactForm {g} {c} />
  <div class="rc"><div class="card cinfo"><h2 style="font-size:18px;margin-bottom:16px">{c.OFFICE_TITLE}</h2>
    <p><b>{c.OFFICE_PHONE}</b>{g.PHONE}</p>{#if g.EMAIL}<p><b>{c.OFFICE_EMAIL}</b>{g.EMAIL}</p>{/if}<p><b>{c.OFFICE_ADDRESS}</b>{g.ADDRESS}</p><p><b>{c.OFFICE_HOURS}</b>{g.HOURS}</p></div>
    <div class="card mc" style="padding:0;overflow:hidden"><a class="map" href={maps} target="_blank" rel="noopener noreferrer" aria-label="Open {g.MAPS_LABEL} in Google Maps">📍</a>
      <div style="padding:14px 16px 16px"><p style="font-size:14px;font-weight:600;color:var(--ink);margin-bottom:12px">{g.MAPS_LABEL}</p>
        <a class="btn gold" style="display:block;padding:14px 18px;font-size:16px" href={maps} target="_blank" rel="noopener noreferrer">📍 {c.MAP_BUTTON}</a></div></div></div>
</div></section>
<Faq items={data.faqs} title={c.FAQ_TITLE ?? g.FAQ_TITLE} sub={c.FAQ_SUB ?? g.FAQ_SUB} />
