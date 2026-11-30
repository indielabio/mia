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
      { threshold: 0.15 }
    );

    if (sectionRef) {
      observer.observe(sectionRef);
    }

    return () => observer.disconnect();
  });
</script>

<section id="contact" class="cta-section" bind:this={sectionRef}>
  <div class="atelier-wrap">
    <div class="cta-canvas reveal" class:visible>
      <span class="micro-label cta-eyebrow">05 / Begin Your Journey</span>
      <h2 class="cta-headline font-serif">
        Begin a quiet, <em>meaningful</em> conversation.
      </h2>
      <p class="cta-copy">
        Choosing the right therapist is a deeply personal decision. Start with an introductory
        consultation to discuss what brings you here, confirm insurance benefits, and explore
        whether our work together feels aligned.
      </p>

      <div class="cta-actions">
        <a
          href={site.links.booking}
          class="atelier-btn atelier-btn-terracotta"
          target="_blank"
          rel="noopener noreferrer"
        >
          Request Consultation via Headway
        </a>
        <a href={site.contact.phoneHref} class="atelier-btn atelier-btn-ghost">
          Call {site.contact.phoneDisplay}
        </a>
      </div>

      <p class="micro-label cta-footnote">
        {site.contact.location} · Private Telehealth Across New York State · {site.contact.hours}
      </p>
    </div>
  </div>
</section>

<style>
  .cta-section {
    width: 100%;
    background-color: var(--paper);
    border-top: 1px solid var(--hairline);
    padding-block: 6.5rem;
  }

  .cta-canvas {
    max-width: 54rem;
    margin: 0 auto;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.85rem;
  }

  .cta-eyebrow {
    color: var(--terracotta);
  }

  .cta-headline {
    font-size: clamp(2.75rem, 5.6vw, 4.9rem);
    font-weight: 300;
    line-height: 1.05;
    letter-spacing: -0.025em;
    color: var(--ink);
  }

  .cta-headline em {
    font-style: italic;
    color: var(--terracotta);
  }

  .cta-copy {
    font-size: 1.05rem;
    font-weight: 300;
    line-height: 1.8;
    color: var(--ink-soft);
    max-width: 38rem;
  }

  .cta-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 1rem 1.25rem;
    padding-top: 0.75rem;
  }

  .cta-footnote {
    color: var(--ink-muted);
    padding-top: 1.5rem;
    border-top: 1px solid var(--hairline);
    width: 100%;
    max-width: 38rem;
  }

  @media (min-width: 768px) {
    .cta-section {
      padding-block: 8.5rem;
    }
  }
</style>
