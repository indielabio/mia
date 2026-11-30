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

<section id="about" class="about-section" bind:this={sectionRef}>
  <div class="editorial-container">
    <div class="about-grid reveal" class:visible>
      <div class="portrait-column">
        <figure class="portrait-card">
          <div class="portrait-frame">
            <img
              src="/images/headshot.jpg"
              alt="Portrait of Mia Dessesaure, LCSW"
              class="portrait-image"
            />
          </div>
          <figcaption class="portrait-caption">
            <span class="caption-name font-serif">{site.brand.fullName}</span>
            <span class="caption-meta label-caps">Founder · Psychotherapist · Author</span>
          </figcaption>
        </figure>
      </div>

      <div class="bio-column">
        <span class="label-caps section-eyebrow">About the Founder</span>
        <h2 class="section-headline font-serif">
          A grounded, nonjudgmental space where you feel genuinely seen.
        </h2>

        <blockquote class="editorial-quote font-serif">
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

        <dl class="credentials-ledger">
          <div class="ledger-item">
            <dt class="font-serif">LCSW</dt>
            <dd>New York State Licensed Clinical Social Worker</dd>
          </div>
          <div class="ledger-item">
            <dt class="font-serif">7+ Years</dt>
            <dd>Dedicated Individual &amp; Relational Practice</dd>
          </div>
          <div class="ledger-item">
            <dt class="font-serif">Integrative</dt>
            <dd>Psychodynamic, Somatic, CBT &amp; Mindfulness</dd>
          </div>
        </dl>

        <div class="bio-footer">
          <a href="#contact" class="text-link">
            <span>Schedule a complimentary introductory call</span>
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              aria-hidden="true"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 10h11m0 0-4-4m4 4-4 4" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .about-section {
    width: 100%;
    background-color: var(--surface-container-low);
    border-top: 1px solid rgba(217, 194, 187, 0.35);
    border-bottom: 1px solid rgba(217, 194, 187, 0.35);
    padding-block: 5rem;
  }

  .about-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 3rem;
    align-items: center;
  }

  .portrait-column {
    display: flex;
    justify-content: center;
  }

  .portrait-card {
    width: 100%;
    max-width: 26rem;
    background-color: var(--surface-container-lowest);
    border: 1px solid rgba(217, 194, 187, 0.55);
    border-radius: var(--radius-2xl);
    padding: 0.875rem;
    box-shadow: var(--shadow-card);
  }

  .portrait-frame {
    border-radius: var(--radius-xl);
    overflow: hidden;
    background-color: var(--surface-container);
    aspect-ratio: 4 / 4.65;
  }

  .portrait-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 12%;
    transform: scale(1.04);
    transform-origin: top center;
  }

  .portrait-caption {
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    padding: 1.15rem 0.5rem 0.45rem;
    text-align: center;
  }

  .caption-name {
    font-size: 1.25rem;
    font-weight: 500;
    color: var(--on-surface);
    line-height: 1.3;
  }

  .caption-meta {
    color: var(--secondary);
    font-size: 0.68rem;
  }

  .bio-column {
    display: flex;
    flex-direction: column;
    gap: 1.35rem;
  }

  .section-eyebrow {
    color: var(--secondary);
  }

  .section-headline {
    font-size: clamp(2rem, 3.4vw, 2.85rem);
    font-weight: 400;
    line-height: 1.18;
    letter-spacing: -0.015em;
    color: var(--on-surface);
  }

  .editorial-quote {
    font-size: clamp(1.2rem, 1.8vw, 1.45rem);
    font-style: italic;
    line-height: 1.55;
    color: var(--on-surface);
    padding-left: 1.25rem;
    border-left: 2px solid var(--primary-container);
    max-width: 40rem;
  }

  .bio-prose {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    color: var(--on-surface-variant);
    max-width: 40rem;
    line-height: 1.75;
  }

  .credentials-ledger {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(10.5rem, 1fr));
    gap: 1.25rem;
    padding-block: 1.5rem;
    margin-top: 0.25rem;
    border-top: 1px solid rgba(217, 194, 187, 0.5);
    border-bottom: 1px solid rgba(217, 194, 187, 0.5);
  }

  .ledger-item dt {
    font-size: 1.35rem;
    font-weight: 500;
    color: var(--primary);
    line-height: 1.3;
    margin-bottom: 0.25rem;
  }

  .ledger-item dd {
    margin: 0;
    font-size: 0.85rem;
    line-height: 1.45;
    color: var(--on-surface-variant);
  }

  .bio-footer {
    padding-top: 0.25rem;
  }

  .text-link {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.925rem;
    font-weight: 500;
    color: var(--primary);
    padding-bottom: 0.25rem;
    border-bottom: 1px solid rgba(125, 61, 41, 0.35);
    transition:
      border-color 0.25s var(--ease-soft),
      color 0.25s var(--ease-soft);
  }

  .text-link svg {
    width: 1.1rem;
    height: 1.1rem;
    transition: transform 0.28s var(--ease-editorial);
  }

  .text-link:hover {
    color: var(--primary-container);
    border-bottom-color: var(--primary-container);
  }

  .text-link:hover svg {
    transform: translateX(4px);
  }

  @media (min-width: 768px) {
    .about-section {
      padding-block: 6.5rem;
    }
  }

  @media (min-width: 1024px) {
    .about-grid {
      grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
      gap: 4.5rem;
    }

    .portrait-column {
      justify-content: flex-start;
    }
  }
</style>
