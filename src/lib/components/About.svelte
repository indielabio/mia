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
      { threshold: 0.12 }
    );

    if (sectionRef) {
      observer.observe(sectionRef);
    }

    return () => observer.disconnect();
  });
</script>

<section id="about" class="about-section" bind:this={sectionRef}>
  <div class="atelier-wrap">
    <div class="chapter-bar reveal" class:visible>
      <span class="micro-label chapter-num">01 / The Founder</span>
      <span class="micro-label chapter-meta">{site.brand.fullName}</span>
    </div>

    <div class="about-grid">
      <figure class="portrait-col reveal" class:visible>
        <div class="portrait-stage">
          <div class="portrait-offset-rule" aria-hidden="true"></div>
          <div class="portrait-viewport">
            <img
              src="/images/headshot.jpg"
              alt="Portrait of Mia Dessesaure, LCSW"
              class="portrait-img"
            />
          </div>
        </div>
        <figcaption class="portrait-caption">
          <span class="micro-label">Plate 02 — Mia Dessesaure, LCSW</span>
          <span class="micro-label caption-muted">Founder · Author</span>
        </figcaption>
      </figure>

      <div class="bio-col reveal reveal-delay-1" class:visible>
        <h2 class="bio-headline font-serif">
          A quiet, nonjudgmental room where you feel <em>genuinely seen.</em>
        </h2>

        <blockquote class="mission-quote font-serif">
          “My mission is to provide a safe, nonjudgmental space where you can feel seen and
          supported—so we can work together toward clarity, balance, and a more peaceful version of
          yourself.”
        </blockquote>

        <div class="bio-prose">
          <p>
            Whether you are navigating relational anxiety, life transitions, burnout, or
            longstanding patterns that no longer serve you, therapy with Mia Dessesaure honors both
            your lived history and your innate capacity for wholeness.
          </p>
          <p>
            Drawing on over seven years of clinical practice across New York, Mia integrates
            psychodynamic insight, cognitive behavioral therapy (CBT), mindfulness, and
            strength-based relational work. She meets each client with warmth and clinical rigor,
            supporting adults, women, and couples in building enduring boundaries and emotional
            self-possession.
          </p>
        </div>

        <dl class="credential-strip">
          <div>
            <dt class="font-serif">LCSW</dt>
            <dd class="micro-label">New York State Licensed</dd>
          </div>
          <div>
            <dt class="font-serif">7+ Years</dt>
            <dd class="micro-label">Clinical Experience</dd>
          </div>
          <div>
            <dt class="font-serif">Integrative</dt>
            <dd class="micro-label">Relational · CBT · Somatic</dd>
          </div>
        </dl>

        <div class="bio-action">
          <a href="#contact" class="atelier-link">
            <span>Schedule an introductory call</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .about-section {
    width: 100%;
    background-color: var(--paper-warm);
    padding-block: 5.5rem;
  }

  .chapter-bar {
    display: flex;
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

  .about-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 3.5rem;
    align-items: start;
  }

  .portrait-col {
    width: 100%;
    max-width: 28rem;
  }

  .portrait-stage {
    position: relative;
  }

  .portrait-offset-rule {
    position: absolute;
    inset: 0.9rem -0.9rem -0.9rem 0.9rem;
    border: 1px solid rgba(138, 66, 43, 0.28);
    border-radius: 3px;
    pointer-events: none;
  }

  .portrait-viewport {
    position: relative;
    z-index: 1;
    aspect-ratio: 4 / 4.85;
    overflow: hidden;
    background-color: var(--paper-stone);
    border-radius: 3px;
  }

  .portrait-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 12%;
    transform: scale(1.05);
    transform-origin: top center;
  }

  .portrait-caption {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.5rem;
    margin-top: 1.65rem;
    color: var(--ink-soft);
  }

  .caption-muted {
    color: var(--ink-muted);
  }

  .bio-col {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  .bio-headline {
    font-size: clamp(2.35rem, 4.2vw, 3.85rem);
    font-weight: 300;
    line-height: 1.08;
    letter-spacing: -0.02em;
    color: var(--ink);
  }

  .bio-headline em {
    font-style: italic;
    color: var(--terracotta);
  }

  .mission-quote {
    font-size: clamp(1.4rem, 2.1vw, 1.85rem);
    font-style: italic;
    font-weight: 400;
    line-height: 1.48;
    color: var(--ink);
    padding-left: 1.5rem;
    border-left: 1.5px solid var(--terracotta);
    max-width: 38rem;
  }

  .bio-prose {
    display: flex;
    flex-direction: column;
    gap: 1.15rem;
    color: var(--ink-soft);
    max-width: 37rem;
    line-height: 1.82;
  }

  .credential-strip {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(9.5rem, 1fr));
    gap: 1.5rem;
    padding-block: 1.75rem;
    border-top: 1px solid var(--hairline);
    border-bottom: 1px solid var(--hairline);
  }

  .credential-strip dt {
    font-size: 2rem;
    font-weight: 400;
    line-height: 1.1;
    color: var(--terracotta);
    margin-bottom: 0.4rem;
  }

  .credential-strip dd {
    margin: 0;
    color: var(--ink-muted);
    font-size: 0.65rem;
  }

  .bio-action {
    padding-top: 0.25rem;
  }

  @media (min-width: 768px) {
    .about-section {
      padding-block: 7.5rem;
    }

    .chapter-bar {
      margin-bottom: 4.5rem;
    }
  }

  @media (min-width: 1024px) {
    .about-grid {
      grid-template-columns: minmax(0, 5fr) minmax(0, 6.5fr);
      gap: 6rem;
      align-items: center;
    }
  }
</style>
