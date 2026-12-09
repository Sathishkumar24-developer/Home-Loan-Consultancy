<script lang="ts">
  import PageHero from '$lib/components/PageHero.svelte';
  import Faq from '$lib/components/Faq.svelte';
  import ContactForm from '$lib/components/ContactForm.svelte';
  import { safeUrl } from '$lib/whatsapp';
  let { data } = $props();
  const c = $derived(data.content.CONTACT), g = $derived(data.content.GLOBAL);
  const maps = $derived(safeUrl('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(g.ADDRESS ?? '')));
</script>
<svelte:head><title>Contact – {g.BRAND}</title></svelte:head>
<PageHero badge={c.BADGE} title={c.TITLE} sub={c.SUB} />
<section class="sec"><div class="wrap cg">
  <ContactForm {g} {c} />
  <div><div class="card cinfo"><h3 style="font-size:18px;margin-bottom:16px">Advisory Office Details</h3>
    <p><b>Phone</b>{g.PHONE}</p><p><b>Email</b>{g.EMAIL}</p><p><b>Address</b>{g.ADDRESS}</p><p><b>Working Hours</b>{g.HOURS}</p></div>
    <div class="card" style="padding:0;margin-top:16px;overflow:hidden"><div class="map">📍</div>
      <div style="display:flex;justify-content:space-between;padding:12px 16px;font-size:13px"><span>{g.MAPS_LABEL}</span><a href={maps} target="_blank" rel="noopener noreferrer"><u>Open in Maps</u></a></div></div></div>
</div></section>
<Faq items={data.faqs} title={g.FAQ_TITLE} sub={g.FAQ_SUB} />
