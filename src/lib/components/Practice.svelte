<script lang="ts">
  import { site } from '../site';

  let sectionRef: HTMLElement;
  let visible = $state(false);
  let openIndex = $state<number>(0);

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
      { threshold: 0.08 }
    );

    if (sectionRef) {
      observer.observe(sectionRef);
    }

    return () => observer.disconnect();
  });

  function togglePillar(idx: number) {
    openIndex = openIndex === idx ? -1 : idx;
  }
</script>

<section id="practice" class="practice-dark" bind:this={sectionRef}>
  <div class="atelier-wrap">
    <div class="chapter-bar reveal" class:visible>
      <span class="micro-label chapter-num">02 / Clinical Philosophy</span>
      <span class="micro-label chapter-meta">Integrative Methodology</span>
    </div>

    <div class="practice-split">
      <div class="practice-intro reveal" class:visible>
        <h2 class="practice-headline font-serif">
          An integrative vessel for <em>meaningful</em> human transformation.
        </h2>
        <p class="practice-copy">
          Therapy with Mia Dessesaure moves beyond surface-level symptom management. Grounded in
          psychodynamic theory, attachment psychology, CBT, and somatic regulation, our
          collaborative work unearths the rooted truths that shape how you love, lead, and relate.
        </p>

        <div class="practice-cta">
          <a
            href={site.links.headway}
            class="atelier-btn atelier-btn-ivory"
            target="_blank"
            rel="noopener noreferrer"
          >
            Verify Insurance via Headway
          </a>
        </div>
      </div>

      <div class="pillars-ledger reveal reveal-delay-1" class:visible>
        {#each site.philosophyPillars as pillar, idx (pillar.index)}
          {@const isOpen = openIndex === idx}
          <article class="pillar-row" class:open={isOpen}>
            <button
              type="button"
              class="pillar-trigger"
              aria-expanded={isOpen}
              onclick={() => togglePillar(idx)}
            >
              <span class="micro-label pillar-num">{pillar.index}</span>
              <div class="pillar-head">
                <h3 class="pillar-title font-serif">{pillar.title}</h3>
                <span class="micro-label pillar-tag">{pillar.tag}</span>
              </div>
              <span class="pillar-plus" class:rotated={isOpen} aria-hidden="true">+</span>
            </button>

            <div class="pillar-body">
              <p class="pillar-desc">{pillar.description}</p>
              {#if isOpen}
                <div class="pillar-detail">
                  <span class="micro-label detail-eyebrow">In Session</span>
                  <p class="detail-copy">{pillar.inSession}</p>
                </div>
              {/if}
            </div>
          </article>
        {/each}
      </div>
    </div>

    <div class="focus-block reveal reveal-delay-2" class:visible>
      <div class="focus-header">
        <span class="micro-label focus-eyebrow">Areas of Clinical Focus</span>
        <p class="focus-note">
          Affirming, individualized care tailored to each client’s nervous system, pace, and lived
          context.
        </p>
      </div>

      <ol class="focus-grid">
        {#each site.clinicalFocusAreas as area, i (area)}
          <li class="focus-item">
            <span class="micro-label focus-num">{String(i + 1).padStart(2, '0')}</span>
            <span class="focus-name font-serif">{area}</span>
          </li>
        {/each}
      </ol>
    </div>
  </div>
</section>

<style>
  .practice-dark {
    width: 100%;
    background-color: var(--espresso);
    color: var(--espresso-ink);
    padding-block: 6rem;
  }

  .chapter-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding-bottom: 1.25rem;
    border-bottom: 1px solid var(--espresso-border);
    margin-bottom: 3.75rem;
  }

  .chapter-num {
    color: var(--terracotta-light);
  }

  .chapter-meta {
    color: var(--espresso-muted);
  }

  .practice-split {
    display: grid;
    grid-template-columns: 1fr;
    gap: 3.5rem;
    align-items: start;
  }

  .practice-headline {
    font-size: clamp(2.4rem, 4.3vw, 3.9rem);
    font-weight: 300;
    line-height: 1.08;
    letter-spacing: -0.02em;
    color: var(--espresso-ink);
  }

  .practice-headline em {
    font-style: italic;
    color: var(--terracotta-light);
  }

  .practice-copy {
    margin-top: 1.75rem;
    color: var(--espresso-muted);
    line-height: 1.82;
    max-width: 31rem;
  }

  .practice-cta {
    margin-top: 2.5rem;
  }

  .pillars-ledger {
    border-top: 1px solid var(--espresso-border);
  }

  .pillar-row {
    border-bottom: 1px solid var(--espresso-border);
    transition: background-color 0.35s var(--ease-soft);
  }

  .pillar-row:hover {
    background-color: rgba(244, 238, 229, 0.025);
  }

  .pillar-trigger {
    width: 100%;
    display: grid;
    grid-template-columns: 2.5rem 1fr auto;
    align-items: baseline;
    gap: 1rem;
    text-align: left;
    padding: 1.85rem 0.75rem 0.9rem;
  }

  .pillar-num {
    color: var(--terracotta-light);
  }

  .pillar-head {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  .pillar-title {
    font-size: clamp(1.65rem, 2.4vw, 2.15rem);
    font-weight: 400;
    line-height: 1.15;
    color: var(--espresso-ink);
    transition: color 0.25s var(--ease-soft);
  }

  .pillar-row:hover .pillar-title,
  .pillar-row.open .pillar-title {
    color: var(--terracotta-light);
  }

  .pillar-tag {
    color: var(--sage-muted);
    font-size: 0.65rem;
  }

  .pillar-plus {
    font-family: var(--font-serif);
    font-size: 1.75rem;
    font-weight: 300;
    line-height: 1;
    color: var(--espresso-muted);
    padding-left: 0.5rem;
    transition:
      transform 0.35s var(--ease-atelier),
      color 0.25s var(--ease-soft);
  }

  .pillar-plus.rotated {
    transform: rotate(45deg);
    color: var(--terracotta-light);
  }

  .pillar-body {
    padding: 0 1.25rem 1.85rem 4.25rem;
  }

  .pillar-desc {
    color: var(--espresso-muted);
    font-size: 0.94rem;
    line-height: 1.75;
    max-width: 38rem;
  }

  .pillar-detail {
    margin-top: 1.25rem;
    padding: 1.15rem 1.35rem;
    background-color: var(--espresso-elevated);
    border-left: 1.5px solid var(--terracotta-light);
  }

  .detail-eyebrow {
    color: var(--terracotta-light);
    display: block;
    margin-bottom: 0.45rem;
  }

  .detail-copy {
    font-size: 0.9rem;
    line-height: 1.7;
    color: var(--espresso-ink);
  }

  /* Clinical Focus Index */
  .focus-block {
    margin-top: 5.5rem;
    padding-top: 3.5rem;
    border-top: 1px solid var(--espresso-border);
  }

  .focus-header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem 2rem;
    margin-bottom: 2.5rem;
  }

  .focus-eyebrow {
    color: var(--terracotta-light);
  }

  .focus-note {
    font-size: 0.9rem;
    color: var(--espresso-muted);
    max-width: 30rem;
  }

  .focus-grid {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    border-top: 1px solid var(--espresso-border);
  }

  .focus-item {
    display: flex;
    align-items: baseline;
    gap: 1rem;
    padding: 1.15rem 0.75rem;
    border-bottom: 1px solid var(--espresso-border);
    transition:
      background-color 0.25s var(--ease-soft),
      padding-left 0.35s var(--ease-atelier);
  }

  .focus-item:hover {
    background-color: rgba(244, 238, 229, 0.035);
    padding-left: 1.15rem;
  }

  .focus-num {
    color: var(--sage-muted);
    font-size: 0.64rem;
  }

  .focus-name {
    font-size: 1.3rem;
    font-weight: 400;
    color: var(--espresso-ink);
  }

  @media (max-width: 639px) {
    .pillar-trigger {
      grid-template-columns: 2rem 1fr auto;
      padding-inline: 0.25rem;
    }

    .pillar-body {
      padding: 0 0.25rem 1.5rem 2.75rem;
    }
  }

  @media (min-width: 768px) {
    .practice-dark {
      padding-block: 8rem;
    }

    .focus-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  @media (min-width: 1024px) {
    .practice-split {
      grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
      gap: 5rem;
    }

    .practice-intro {
      position: sticky;
      top: 7.5rem;
    }

    .focus-grid {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }
</style>
