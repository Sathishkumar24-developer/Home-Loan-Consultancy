<script lang="ts">
  let { badge, title, sub }: { badge: string; title: string; sub: string } = $props();
</script>
<section class="dark ph"><div class="wrap"><span class="badge">{badge}</span><h1 class="pre">{title}</h1><p>{sub}</p></div></section>
