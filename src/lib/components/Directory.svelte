<script lang="ts">
  import { site } from '../site';

  let sectionRef: HTMLElement;
  let visible = $state(false);

  $effect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible = true;
            observer.disconnect();
          }
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef) {
      observer.observe(sectionRef);
    }

    return () => observer.disconnect();
  });
</script>

<section id="directory" class="directory-section" bind:this={sectionRef}>
  <div class="atelier-wrap">
    <div class="chapter-bar reveal" class:visible>
      <span class="micro-label chapter-num">04 / Verified Portals</span>
      <span class="micro-label chapter-meta">Clinical &amp; Institutional Directory</span>
    </div>

    <div class="directory-intro reveal" class:visible>
      <h2 class="directory-headline font-serif">
        Verified across <em>trusted</em> clinical registries.
      </h2>
      <p class="directory-copy">
        Verify licensure, confirm in-network insurance benefits, schedule directly through clinical
        portals, or explore Mia’s published work.
      </p>
    </div>

    <ul class="index-list reveal reveal-delay-1" class:visible>
      {#each site.directories as portal (portal.index)}
        <li class="index-item">
          <a href={portal.href} class="index-row" target="_blank" rel="noopener noreferrer">
            <span class="micro-label row-num">{portal.index}</span>
            <span class="row-title font-serif">{portal.title}</span>
            <span class="micro-label row-cat">{portal.category}</span>
            <span class="row-desc">{portal.description}</span>
            <span class="row-arrow" aria-hidden="true">↗</span>
          </a>
        </li>
      {/each}
    </ul>
  </div>
</section>

<style>
  .directory-section {
    width: 100%;
    background-color: var(--paper-warm);
    border-top: 1px solid var(--hairline);
    padding-block: 5.5rem;
  }

  .chapter-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding-bottom: 1.25rem;
    border-bottom: 1px solid var(--hairline);
    margin-bottom: 3.5rem;
  }

  .chapter-num {
    color: var(--terracotta);
  }

  .chapter-meta {
    color: var(--ink-muted);
  }

  .directory-intro {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
    align-items: end;
    margin-bottom: 3.5rem;
  }

  .directory-headline {
    font-size: clamp(2.35rem, 4.1vw, 3.65rem);
    font-weight: 300;
    line-height: 1.08;
    letter-spacing: -0.02em;
    color: var(--ink);
  }

  .directory-headline em {
    font-style: italic;
    color: var(--terracotta);
  }

  .directory-copy {
    color: var(--ink-soft);
    line-height: 1.75;
    max-width: 28rem;
  }

  .index-list {
    list-style: none;
    border-top: 1px solid var(--hairline-strong);
  }

  .index-item {
    border-bottom: 1px solid var(--hairline);
  }

  .index-row {
    display: grid;
    grid-template-columns: 2.5rem 1fr auto;
    grid-template-areas:
      'num title arrow'
      'num cat arrow'
      'num desc arrow';
    align-items: baseline;
    gap: 0.35rem 1.25rem;
    padding: 1.75rem 0.75rem;
    transition:
      background-color 0.35s var(--ease-soft),
      padding-inline 0.4s var(--ease-atelier);
  }

  .index-row:hover {
    background-color: var(--paper-bright);
    padding-inline: 1.5rem;
  }

  .row-num {
    grid-area: num;
    color: var(--sage);
  }

  .row-title {
    grid-area: title;
    font-size: clamp(1.65rem, 2.4vw, 2.2rem);
    font-weight: 400;
    line-height: 1.15;
    color: var(--ink);
    transition: color 0.3s var(--ease-soft);
  }

  .index-row:hover .row-title {
    color: var(--terracotta);
  }

  .row-cat {
    grid-area: cat;
    color: var(--ink-muted);
    font-size: 0.65rem;
  }

  .row-desc {
    grid-area: desc;
    font-size: 0.9rem;
    color: var(--ink-soft);
    line-height: 1.55;
  }

  .row-arrow {
    grid-area: arrow;
    align-self: center;
    font-family: var(--font-serif);
    font-size: 1.5rem;
    color: var(--ink-muted);
    transition:
      transform 0.4s var(--ease-atelier),
      color 0.3s var(--ease-soft);
  }

  .index-row:hover .row-arrow {
    color: var(--terracotta);
    transform: translate(5px, -4px);
  }

  @media (min-width: 768px) {
    .directory-section {
      padding-block: 7.5rem;
    }

    .directory-intro {
      grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
      gap: 3rem;
    }
  }

  @media (min-width: 1024px) {
    .index-row {
      grid-template-columns:
        3.5rem minmax(14rem, 1.15fr) minmax(10rem, 0.75fr) minmax(16rem, 1.5fr)
        2rem;
      grid-template-areas: 'num title cat desc arrow';
      align-items: center;
      gap: 1.5rem;
      padding: 2rem 1rem;
    }

    .index-row:hover {
      padding-inline: 1.75rem;
    }
  }
</style>
