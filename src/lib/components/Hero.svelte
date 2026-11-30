<script lang="ts">
  import { site } from '../site';

  let visible = $state(false);
  let scrollY = $state(0);

  $effect(() => {
    const frame = requestAnimationFrame(() => {
      visible = true;
    });
    return () => cancelAnimationFrame(frame);
  });

  let parallaxOffset = $derived(Math.min(scrollY * 0.08, 48));
</script>

<svelte:window bind:scrollY />

<section id="top" class="hero">
  <div class="atelier-wrap">
    <div class="masthead-bar reveal" class:visible>
      <span class="micro-label masthead-left">
        <span class="dot" aria-hidden="true"></span>
        Relational &amp; Somatic Psychotherapy
      </span>
      <span class="micro-label masthead-right">New York City · Telehealth Across NY State</span>
    </div>

    <div class="hero-stage">
      <div class="hero-headline-row reveal" class:visible>
        <h1 class="hero-title font-serif">
          Cultivating sovereignty,
          <em>emotional depth,</em>
          and intimate wholeness.
        </h1>
      </div>

      <div class="hero-split">
        <div class="hero-editorial reveal reveal-delay-1" class:visible>
          <p class="hero-deck">
            A quiet psychotherapy studio founded by <strong>{site.brand.fullName}</strong>.
            Dedicated to adults, women, and couples untangling relational anxiety, rebuilding
            self-trust, and stepping into grounded self-possession.
          </p>

          <div class="hero-actions">
            <a
              href={site.links.booking}
              class="atelier-btn atelier-btn-terracotta"
              target="_blank"
              rel="noopener noreferrer"
            >
              Schedule Consultation
            </a>
            <a href="#about" class="atelier-link">
              <span>Meet Mia</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div class="hero-note">
            <span class="micro-label note-label">Availability</span>
            <p class="note-text">
              Accepting new individual &amp; couples clients in New York. In-network insurance
              verified seamlessly through Headway.
            </p>
          </div>
        </div>

        <figure class="hero-plate reveal reveal-delay-2" class:visible>
          <div class="plate-viewport">
            <img
              src="/images/studio-interior.jpg"
              alt="Sunlit travertine and linen psychotherapy studio interior"
              class="plate-image"
              style="transform: translateY({parallaxOffset}px) scale(1.07);"
            />
          </div>
          <figcaption class="plate-caption">
            <span class="micro-label">Plate 01 — The Consultation Studio</span>
            <span class="micro-label caption-dim">Calm · Confidential · Intentional</span>
          </figcaption>
        </figure>
      </div>
    </div>

    <dl class="hero-ledger reveal reveal-delay-2" class:visible>
      <div class="ledger-cell">
        <span class="micro-label ledger-num">01</span>
        <div>
          <dt class="micro-label">In-Person Studio</dt>
          <dd>Bronx, NY 10475 &amp; Greater NYC</dd>
        </div>
      </div>
      <div class="ledger-cell">
        <span class="micro-label ledger-num">02</span>
        <div>
          <dt class="micro-label">Virtual Practice</dt>
          <dd>Private Telehealth Across NY State</dd>
        </div>
      </div>
      <div class="ledger-cell">
        <span class="micro-label ledger-num">03</span>
        <div>
          <dt class="micro-label">Credentials</dt>
          <dd>NYS LCSW · 7+ Years Clinical Practice</dd>
        </div>
      </div>
    </dl>
  </div>
</section>

<style>
  .hero {
    width: 100%;
    padding-top: calc(var(--header-height) + 1.5rem);
    padding-bottom: 4.5rem;
    background-color: var(--paper);
  }

  .masthead-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem 1.5rem;
    padding-bottom: 1.25rem;
    border-bottom: 1px solid var(--hairline);
  }

  .masthead-left {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    color: var(--terracotta);
  }

  .dot {
    width: 0.42rem;
    height: 0.42rem;
    border-radius: 9999px;
    background-color: var(--terracotta);
  }

  .masthead-right {
    color: var(--ink-muted);
  }

  .hero-stage {
    padding-top: 2.5rem;
  }

  .hero-headline-row {
    max-width: 72rem;
    margin-bottom: 2.75rem;
  }

  .hero-title {
    font-size: clamp(2.85rem, 6.2vw, 5.75rem);
    font-weight: 300;
    line-height: 1.03;
    letter-spacing: -0.025em;
    color: var(--ink);
  }

  .hero-title em {
    font-style: italic;
    font-weight: 300;
    color: var(--terracotta);
  }

  .hero-split {
    display: grid;
    grid-template-columns: 1fr;
    gap: 3rem;
    align-items: end;
  }

  .hero-editorial {
    display: flex;
    flex-direction: column;
    gap: 2.25rem;
    padding-bottom: 0.5rem;
  }

  .hero-deck {
    font-size: 1.05rem;
    font-weight: 300;
    line-height: 1.8;
    color: var(--ink-soft);
    max-width: 30rem;
  }

  .hero-deck strong {
    font-weight: 500;
    color: var(--ink);
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1.5rem 2rem;
  }

  .hero-note {
    padding-top: 1.75rem;
    border-top: 1px solid var(--hairline);
    max-width: 26rem;
  }

  .note-label {
    color: var(--sage);
    display: block;
    margin-bottom: 0.5rem;
  }

  .note-text {
    font-size: 0.85rem;
    line-height: 1.65;
    color: var(--ink-muted);
  }

  .hero-plate {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
  }

  .plate-viewport {
    position: relative;
    overflow: hidden;
    background-color: var(--paper-stone);
    border-radius: 3px;
    aspect-ratio: 16 / 11;
  }

  .plate-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    will-change: transform;
  }

  .plate-caption {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.5rem;
    color: var(--ink-soft);
  }

  .caption-dim {
    color: var(--ink-muted);
  }

  .hero-ledger {
    display: grid;
    grid-template-columns: 1fr;
    margin-top: 4rem;
    border-top: 1px solid var(--hairline);
    border-bottom: 1px solid var(--hairline);
  }

  .ledger-cell {
    display: flex;
    align-items: flex-start;
    gap: 1.25rem;
    padding-block: 1.5rem;
    border-bottom: 1px solid var(--hairline);
  }

  .ledger-cell:last-child {
    border-bottom: none;
  }

  .ledger-num {
    color: var(--sage);
    padding-top: 0.1rem;
  }

  .ledger-cell dt {
    color: var(--ink-muted);
    margin-bottom: 0.35rem;
  }

  .ledger-cell dd {
    margin: 0;
    font-family: var(--font-serif);
    font-size: 1.35rem;
    font-weight: 400;
    line-height: 1.25;
    color: var(--ink);
  }

  @media (min-width: 768px) {
    .hero {
      padding-top: calc(var(--header-height) + 2.25rem);
      padding-bottom: 5.5rem;
    }

    .hero-ledger {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .ledger-cell {
      padding: 1.75rem 2rem 1.75rem 0;
      border-bottom: none;
      border-right: 1px solid var(--hairline);
    }

    .ledger-cell:not(:first-child) {
      padding-left: 2rem;
    }

    .ledger-cell:last-child {
      border-right: none;
      padding-right: 0;
    }
  }

  @media (min-width: 1024px) {
    .hero-stage {
      padding-top: 3.25rem;
    }

    .hero-headline-row {
      margin-bottom: 3.5rem;
    }

    .hero-split {
      grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
      gap: 4.5rem;
    }

    .plate-viewport {
      aspect-ratio: 16 / 10.5;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .plate-image {
      transform: none !important;
    }
  }
</style>
