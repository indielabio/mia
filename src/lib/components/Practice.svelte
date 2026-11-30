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

<section id="practice" class="practice-section" bind:this={sectionRef}>
  <div class="editorial-container">
    <div class="practice-grid reveal" class:visible>
      <div class="practice-intro">
        <span class="label-caps section-eyebrow">Clinical Philosophy</span>
        <h2 class="section-headline font-serif">
          An integrative vessel for meaningful human transformation.
        </h2>
        <p class="section-copy">
          Therapy with Mia Dessesaure moves past superficial symptom management. Grounded in
          psychodynamic theory, attachment psychology, CBT, and somatic grounding, our collaborative
          work unearths the rooted truths that dictate how you love, lead, and relate.
        </p>
      </div>

      <div class="pillars-grid">
        {#each site.philosophyPillars as pillar (pillar.title)}
          <article class="pillar-card">
            <div class="pillar-icon tone-{pillar.tone}" aria-hidden="true">
              {#if pillar.icon === 'heart'}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                  />
                </svg>
              {:else if pillar.icon === 'mind'}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z"
                  />
                </svg>
              {:else if pillar.icon === 'lotus'}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 21c4.5-2.25 7.5-5.75 7.5-10.25 0-1.9-.65-3.65-1.75-5-.85 2.05-2.45 3.6-4.5 4.25.5-2.6-.1-5.2-1.25-7-1.15 1.8-1.75 4.4-1.25 7-2.05-.65-3.65-2.2-4.5-4.25-1.1 1.35-1.75 3.1-1.75 5C4.5 15.25 7.5 18.75 12 21Z"
                  />
                </svg>
              {:else}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
                  />
                </svg>
              {/if}
            </div>
            <h3 class="pillar-title font-serif">{pillar.title}</h3>
            <p class="pillar-desc">{pillar.description}</p>
          </article>
        {/each}
      </div>
    </div>

    <div class="specialties-strip reveal" class:visible>
      <div class="specialties-heading">
        <span class="label-caps specialties-eyebrow">Clinical Specialties &amp; Areas of Focus</span
        >
        <p class="specialties-sub">
          Personalized, affirming care tailored to each client’s rhythm and history.
        </p>
      </div>

      <ul class="subject-tags" aria-label="Areas of clinical expertise">
        {#each site.clinicalFocusAreas as area (area)}
          <li class="subject-tag">{area}</li>
        {/each}
      </ul>
    </div>
  </div>
</section>

<style>
  .practice-section {
    width: 100%;
    background-color: var(--surface);
    padding-block: 5rem;
  }

  .practice-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 3rem;
    align-items: start;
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
    margin-top: 0.75rem;
  }

  .section-copy {
    color: var(--on-surface-variant);
    margin-top: 1.5rem;
    line-height: 1.75;
    max-width: 34rem;
  }

  .pillars-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .pillar-card {
    background-color: var(--surface-container-lowest);
    border: 1px solid rgba(217, 194, 187, 0.45);
    border-radius: var(--radius-xl);
    padding: 2rem;
    box-shadow: var(--shadow-card);
    display: flex;
    flex-direction: column;
    gap: 1rem;
    transition:
      border-color 0.25s var(--ease-soft),
      transform 0.3s var(--ease-editorial);
  }

  .pillar-card:hover {
    border-color: rgba(125, 61, 41, 0.38);
    transform: translateY(-2px);
  }

  .pillar-icon {
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 9999px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .pillar-icon svg {
    width: 1.2rem;
    height: 1.2rem;
  }

  .tone-primary {
    background-color: var(--primary-fixed);
    color: var(--primary);
  }

  .tone-secondary {
    background-color: var(--secondary-fixed);
    color: var(--secondary);
  }

  .tone-tertiary {
    background-color: var(--tertiary-fixed);
    color: var(--tertiary);
  }

  .tone-neutral {
    background-color: var(--surface-container-highest);
    color: var(--on-surface);
  }

  .pillar-title {
    font-size: 1.3rem;
    font-weight: 500;
    line-height: 1.3;
    color: var(--on-surface);
  }

  .pillar-desc {
    font-size: 0.9rem;
    line-height: 1.6;
    color: var(--on-surface-variant);
  }

  .specialties-strip {
    margin-top: 4rem;
    padding-top: 2.75rem;
    border-top: 1px solid rgba(217, 194, 187, 0.45);
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.75rem;
    align-items: center;
  }

  .specialties-eyebrow {
    color: var(--primary);
    display: block;
  }

  .specialties-sub {
    font-size: 0.925rem;
    color: var(--on-surface-variant);
    margin-top: 0.4rem;
  }

  .subject-tags {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.625rem;
  }

  .subject-tag {
    font-size: 0.78rem;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--on-surface-variant);
    background-color: var(--surface-container-low);
    border: 1px solid rgba(217, 194, 187, 0.6);
    border-radius: var(--radius-pill);
    padding: 0.5rem 1rem;
    transition:
      background-color 0.25s var(--ease-soft),
      border-color 0.25s var(--ease-soft),
      color 0.25s var(--ease-soft);
  }

  .subject-tag:hover {
    background-color: var(--surface-container);
    border-color: var(--primary-container);
    color: var(--on-surface);
  }

  @media (min-width: 640px) {
    .pillars-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1.75rem;
    }
  }

  @media (min-width: 768px) {
    .practice-section {
      padding-block: 6.5rem;
    }
  }

  @media (min-width: 1024px) {
    .practice-grid {
      grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
      gap: 3.5rem;
    }

    .specialties-strip {
      grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
      gap: 3.5rem;
    }
  }
</style>
