<script lang="ts">
  let { label, value = $bindable(), min, max, step, fmt }: { label: string; value: number; min: number; max: number; step: number; fmt: (n: number) => string } = $props();
</script>
<div class="sl"><div><span>{label}</span><span>{fmt(value)}</span></div>
  <input type="range" {min} {max} {step} bind:value aria-label={label} /></div>
