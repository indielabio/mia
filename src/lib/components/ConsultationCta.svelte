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
  <div class="editorial-container">
    <div class="cta-inner reveal" class:visible>
      <span class="label-caps cta-eyebrow">Begin Your Collaborative Journey</span>
      <h2 class="cta-headline font-serif">Schedule a complimentary introductory consultation.</h2>
      <p class="cta-copy">
        Choosing the right psychotherapist is an intimate and consequential decision. We begin with
        an introductory consultation to discuss your goals, answer questions about insurance and
        modalities, and assess relational fit.
      </p>

      <div class="cta-actions">
        <a
          href={site.links.booking}
          class="pill-btn pill-btn-primary cta-primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          Request Consultation Time
        </a>
        <a href={site.contact.phoneHref} class="pill-btn pill-btn-outline cta-secondary">
          Call Studio: {site.contact.phoneDisplay}
        </a>
      </div>
    </div>
  </div>
</section>

<style>
  .cta-section {
    width: 100%;
    background-color: var(--surface-container-low);
    border-top: 1px solid rgba(217, 194, 187, 0.35);
    padding-block: 5.5rem;
  }

  .cta-inner {
    max-width: 48rem;
    margin: 0 auto;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
  }

  .cta-eyebrow {
    color: var(--primary);
  }

  .cta-headline {
    font-size: clamp(2.15rem, 4vw, 3.25rem);
    font-weight: 400;
    line-height: 1.15;
    letter-spacing: -0.015em;
    color: var(--on-surface);
  }

  .cta-copy {
    font-size: 1.1rem;
    font-weight: 300;
    line-height: 1.75;
    color: var(--on-surface-variant);
    max-width: 39rem;
  }

  .cta-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 1rem;
    padding-top: 0.75rem;
  }

  .cta-primary {
    padding: 1rem 2.25rem;
    box-shadow: var(--shadow-cta-lg);
  }

  .cta-secondary {
    padding: 1rem 2rem;
    background-color: var(--surface);
  }

  @media (min-width: 768px) {
    .cta-section {
      padding-block: 7rem;
    }
  }
</style>
