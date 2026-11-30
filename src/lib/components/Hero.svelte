<script lang="ts">
  import { site } from '../site';

  let visible = $state(false);

  $effect(() => {
    const frame = requestAnimationFrame(() => {
      visible = true;
    });
    return () => cancelAnimationFrame(frame);
  });
</script>

<section id="top" class="hero">
  <div class="editorial-container">
    <div class="hero-grid reveal" class:visible>
      <div class="hero-copy">
        <div class="eyebrow-row">
          <span class="eyebrow-dot" aria-hidden="true"></span>
          <span class="label-caps eyebrow-text">Bespoke Relational &amp; Somatic Psychotherapy</span
          >
        </div>

        <h1 class="hero-headline font-serif">
          Cultivating sovereignty, emotional depth, and intimate wholeness.
        </h1>

        <p class="hero-lead">
          A boutique psychotherapy studio founded by {site.brand.fullName}. Designed for discerning
          adults, creators, and couples seeking to untangle relational anxiety, transcend pattern
          repetition, and step into grounded self-possession.
        </p>

        <div class="hero-actions">
          <a
            href={site.links.booking}
            class="pill-btn pill-btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Schedule Initial Consultation
          </a>
          <a href="#practice" class="pill-btn pill-btn-soft">Explore The Practice</a>
        </div>

        <dl class="hero-meta">
          <div>
            <dt>In-Person Atelier</dt>
            <dd>Bronx &amp; Greater NYC</dd>
          </div>
          <div>
            <dt>Virtual Consultations</dt>
            <dd>Telehealth Across NY State</dd>
          </div>
          <div>
            <dt>License &amp; Reg</dt>
            <dd>NYS Licensed Clinical Social Worker</dd>
          </div>
        </dl>
      </div>

      <div class="hero-media">
        <div class="studio-frame">
          <img
            src="/images/studio-interior.jpg"
            alt="Warm travertine and natural-light psychotherapy studio interior"
            class="studio-image"
          />
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .hero {
    width: 100%;
    padding-top: 7.5rem;
    padding-bottom: 4.5rem;
    background-color: var(--surface);
  }

  .hero-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 3rem;
    align-items: center;
  }

  .hero-copy {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .eyebrow-row {
    display: inline-flex;
    align-items: center;
    gap: 0.625rem;
  }

  .eyebrow-dot {
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 9999px;
    background-color: var(--primary);
    flex-shrink: 0;
  }

  .eyebrow-text {
    color: var(--secondary);
  }

  .hero-headline {
    font-size: clamp(2.4rem, 4.7vw, 4.1rem);
    font-weight: 400;
    line-height: 1.13;
    letter-spacing: -0.02em;
    color: var(--on-surface);
  }

  .hero-lead {
    font-size: 1.125rem;
    font-weight: 300;
    line-height: 1.72;
    letter-spacing: 0.01em;
    color: var(--on-surface-variant);
    max-width: 40rem;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem;
    padding-top: 0.5rem;
  }

  .hero-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 1.5rem 2.5rem;
    padding-top: 1.5rem;
    margin-top: 0.5rem;
    border-top: 1px solid rgba(217, 194, 187, 0.45);
    font-size: 0.875rem;
    line-height: 1.45;
    color: var(--on-surface-variant);
  }

  .hero-meta dt {
    font-weight: 600;
    color: var(--on-surface);
  }

  .hero-meta dd {
    margin: 0;
  }

  .studio-frame {
    position: relative;
    border-radius: var(--radius-2xl);
    overflow: hidden;
    background-color: var(--surface-container-high);
    box-shadow: var(--shadow-editorial);
    aspect-ratio: 4 / 3;
  }

  .studio-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }

  @media (min-width: 768px) {
    .hero {
      padding-top: 8.5rem;
      padding-bottom: 5.5rem;
    }
  }

  @media (min-width: 1024px) {
    .hero {
      padding-top: 9.5rem;
      padding-bottom: 6.5rem;
    }

    .hero-grid {
      grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
      gap: 4rem;
    }

    .studio-frame {
      aspect-ratio: 5 / 6;
    }
  }
</style>
