<script lang="ts">
  let { label, value = $bindable(), min, max, step, fmt, hint = '' }: { label: string; value: number; min: number; max: number; step: number; fmt: (n: number) => string; hint?: string } = $props();
</script>
<div class="sl"><div><span>{label}</span><span>{fmt(value)}</span></div>
  <input type="range" {min} {max} {step} bind:value aria-label={label} />{#if hint}<small class="hint">{hint}</small>{/if}</div>
