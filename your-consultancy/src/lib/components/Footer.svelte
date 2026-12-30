<script lang="ts">
  let { g }: { g: Record<string, string> } = $props();
  const loans = ['Home Loan', 'Flat Loan', 'Property Loan', 'Plot & Construction Loan', 'Balance Transfer & Top-Up'];
</script>
<footer><div class="wrap">
  <div class="fg">
    <div><a href="/" class="logo"><span class="mark">⌂</span>{g.BRAND}</a><p style="margin-top:14px;color:#d3dcee">{g.FOOTER_TAGLINE}</p></div>
    <div><h4>Quick Links</h4><ul><li><a href="/">Home</a></li><li><a href="/about-us">About Us</a></li><li><a href="/loans">Loan Solutions</a></li><li><a href="/#emi-calculator">EMI Calculator</a></li><li><a href="/contact-us">Contact Us</a></li></ul></div>
    <div><h4>Loan Types</h4><ul>{#each loans as l}<li><a href="/loans">{l}</a></li>{/each}</ul></div>
    <div><h4>Reach Us</h4><ul><li>{g.PHONE}</li>{#if g.EMAIL}<li>{g.EMAIL}</li>{/if}<li><span class="ol">{g.HEAD_OFFICE_LABEL}</span>{g.ADDRESS_SHORT}</li><li><span class="ol">{g.BRANCH_OFFICE_LABEL}</span>{g.BRANCH_ADDRESS_SHORT}</li><li>{g.HOURS.replace(/\s*\(.*\)/, '')}</li></ul></div>
  </div>
  <div class="fb"><span>© {new Date().getFullYear()} {g.BRAND}. All rights reserved.</span>{#if g.FOOTER_NOTE}<span>{g.FOOTER_NOTE}</span>{/if}</div>
</div></footer>
<style>
  .ol { display: block; color: var(--gold); font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: .04em; }
</style>
