<script lang="ts">
  import { buildWaUrl, clean, fill } from '$lib/whatsapp';
  let { g, c }: { g: Record<string, string>; c: Record<string, string> } = $props();
  const questions = $derived([c.QUESTION_1, c.QUESTION_2, c.QUESTION_3].filter(Boolean));
  let name = $state(''), phone = $state(''), amount = $state(''), message = $state('');
  let error = $state(''), fallback = $state(''), cooling = $state(false), picked = $state(-1);

  function pick(i: number) { picked = i; message = questions[i].slice(0, 500); }

  function send(e: SubmitEvent) {
    e.preventDefault();
    if (cooling) return;
    const v = { name: clean(name, 60), phone: clean(phone, 20), amount: clean(amount, 30), message: clean(message, 500) };
    if (v.name.length < 2) return void (error = 'Enter your full name (2–60 characters).');
    if (!/^[+\d][\d\s-]{6,18}$/.test(v.phone)) return void (error = 'Enter a valid phone number.');
    if (v.message.length < 5) return void (error = 'Type a message or pick one of the questions above.');
    const url = buildWaUrl(g.WHATSAPP_NUMBER, fill(g.WHATSAPP_TEMPLATE, { brand: g.BRAND, ...v, amount: v.amount || 'Not specified' }));
    if (!url) return void (error = 'WhatsApp is not configured. Please call us instead.');
    error = ''; cooling = true; setTimeout(() => (cooling = false), 4000);
    const w = window.open(url, '_blank', 'noopener,noreferrer');
    fallback = w ? '' : url;
  }
</script>
<form class="card" onsubmit={send} novalidate>
  <h2 style="font-size:22px">{c.FORM_TITLE}</h2><p class="sub" style="font-size:13px">{c.FORM_SUB}</p>
  <label for="n">{c.LABEL_NAME}</label><input id="n" type="text" maxlength="60" required placeholder={c.PH_NAME} bind:value={name} autocomplete="name" />
  <div class="two"><div><label for="p">{c.LABEL_PHONE}</label><input id="p" type="tel" maxlength="20" required placeholder={c.PH_PHONE} bind:value={phone} autocomplete="tel" /></div>
  <div><label for="a">{c.LABEL_AMOUNT}</label><input id="a" type="text" maxlength="30" placeholder={c.PH_AMOUNT} bind:value={amount} /></div></div>
  <label for="m">{c.LABEL_MESSAGE}</label>
  <div class="qs" role="group" aria-label="Quick questions">{#each questions as q, i}<button type="button" class="q" aria-pressed={picked === i} onclick={() => pick(i)}>{q}</button>{/each}</div>
  <textarea id="m" maxlength="500" required style="margin-top:8px;margin-bottom:16px" placeholder={c.PH_MESSAGE} bind:value={message} oninput={() => (picked = -1)}></textarea>
  {#if error}<p class="err" role="alert">{error}</p>{/if}
  <button class="btn wa" style="width:100%;margin-top:auto" disabled={cooling}>{c.SUBMIT}</button>
  {#if fallback}<p class="ok">Popup blocked? <a href={fallback} target="_blank" rel="noopener noreferrer"><u>Open WhatsApp here</u></a>.</p>{/if}
</form>
