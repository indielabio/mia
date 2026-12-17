<script lang="ts">
  import { site, pad } from '../site';
  import { reveal } from '../reveal';
</script>

<section id="portals" class="section portals">
  <div class="wrap">
    <div class="head" use:reveal>
      <div class="eyebrow">— 04 / Verified Portals</div>
      <h2 class="h2">Verified across trusted clinical registries.</h2>
      <p class="lede">
        Confirm licensure, verify in-network insurance benefits, book directly, or explore Mia's
        published work.
      </p>
    </div>

    <div class="list" use:reveal>
      {#each site.portals as p, i (p.name)}
        <a class="prow" href={p.href} target="_blank" rel="noopener noreferrer">
          <span class="num">{pad(i)}</span>
          <span class="name-col">
            <span class="name">{p.name}</span>
            <span class="kind">{p.kind}</span>
          </span>
          <span class="desc">{p.description}</span>
          <span class="arrow" aria-hidden="true">↗</span>
        </a>
      {/each}
    </div>

    <div class="note" use:reveal>
      <p>
        <strong>Out-of-network or self-pay?</strong> Superbills are available to help with out-of-network
        reimbursement. Reach out anytime—we'll help find an accessible path forward.
      </p>
      <a
        class="lift btn btn-ink"
        href={site.links.headway}
        target="_blank"
        rel="noopener noreferrer">Check Insurance on Headway ↗</a
      >
    </div>
  </div>
</section>

<style>
  .portals {
    background: #fff;
    border-bottom: 1px solid var(--line);
  }

  .head {
    max-width: 600px;
    margin-bottom: 32px;
  }

  .head .lede {
    margin-top: 12px;
  }

  .list {
    border-top: 1px solid var(--line);
  }

  .prow {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 18px;
    padding: 22px 12px;
    border-bottom: 1px solid var(--line);
    transition: background-color 0.2s ease;
  }

  .prow:hover {
    background: var(--ground);
    opacity: 1;
  }

  .num {
    flex: 0 0 34px;
    font-size: 12px;
    font-weight: 600;
    color: var(--teal);
    letter-spacing: 0.1em;
  }

  .name-col {
    flex: 1 1 220px;
  }

  .name {
    display: block;
    font-family: var(--font-serif);
    font-size: 23px;
    font-weight: 600;
    color: var(--ink);
    line-height: 1.15;
  }

  .kind {
    display: block;
    font-size: 11.5px;
    font-weight: 400;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--muted);
    margin-top: 2px;
  }

  .desc {
    flex: 1.6 1 320px;
    font-size: 14.5px;
    color: var(--muted);
  }

  .arrow {
    flex: 0 0 38px;
    height: 38px;
    border-radius: 50%;
    border: 1px solid rgba(17, 53, 66, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--ink);
  }

  .note {
    margin-top: 36px;
    padding: 24px 26px;
    border-radius: 18px;
    background: var(--mist);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
  }

  .note p {
    flex: 1 1 420px;
    font-size: 14.5px;
    color: var(--ink);
    max-width: 640px;
  }

  .note strong {
    font-weight: 600;
  }

  @media (max-width: 640px) {
    .desc {
      flex-basis: 100%;
      padding-left: 52px;
    }

    .arrow {
      display: none;
    }
  }
</style>
