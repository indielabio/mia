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

<section id="directory" class="directory-section" bind:this={sectionRef}>
  <div class="editorial-container">
    <div class="directory-header reveal" class:visible>
      <span class="label-caps section-eyebrow">Curated Portals &amp; Network Directory</span>
      <h2 class="section-headline font-serif">Verified across professional directories</h2>
      <p class="section-copy">
        Seamlessly verify credentials, review insurance compatibility, book through institutional
        portals, or explore Mia’s published clinical work.
      </p>
    </div>

    <div class="directory-grid reveal" class:visible>
      {#each site.directories as portal (portal.title)}
        <a href={portal.href} class="portal-card" target="_blank" rel="noopener noreferrer">
          <div class="portal-top">
            <span class="label-caps portal-category">{portal.category}</span>
            <svg
              class="portal-arrow"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              aria-hidden="true"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M6 14 14 6m0 0H7.5M14 6v6.5"
              />
            </svg>
          </div>
          <h3 class="portal-title font-serif">{portal.title}</h3>
          <p class="portal-desc">{portal.description}</p>
        </a>
      {/each}
    </div>
  </div>
</section>

<style>
  .directory-section {
    width: 100%;
    background-color: var(--surface);
    border-top: 1px solid rgba(217, 194, 187, 0.35);
    padding-block: 4.5rem;
  }

  .directory-header {
    text-align: center;
    max-width: 44rem;
    margin: 0 auto 3.5rem;
  }

  .section-eyebrow {
    color: var(--secondary);
  }

  .section-headline {
    font-size: clamp(2rem, 3.2vw, 2.65rem);
    font-weight: 400;
    line-height: 1.2;
    letter-spacing: -0.015em;
    color: var(--on-surface);
    margin-top: 0.65rem;
  }

  .section-copy {
    color: var(--on-surface-variant);
    margin-top: 1rem;
    line-height: 1.7;
  }

  .directory-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .portal-card {
    background-color: var(--surface-container-low);
    border: 1px solid rgba(217, 194, 187, 0.42);
    border-radius: var(--radius-2xl);
    padding: 1.65rem;
    display: flex;
    flex-direction: column;
    transition:
      background-color 0.25s var(--ease-soft),
      border-color 0.25s var(--ease-soft),
      transform 0.3s var(--ease-editorial);
  }

  .portal-card:hover {
    background-color: var(--surface-container);
    border-color: rgba(125, 61, 41, 0.35);
    transform: translateY(-2px);
  }

  .portal-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.15rem;
  }

  .portal-category {
    color: var(--on-surface-variant);
  }

  .portal-arrow {
    width: 1.2rem;
    height: 1.2rem;
    color: var(--outline);
    transition:
      color 0.25s var(--ease-soft),
      transform 0.28s var(--ease-editorial);
  }

  .portal-card:hover .portal-arrow {
    color: var(--primary);
    transform: translate(3px, -3px);
  }

  .portal-title {
    font-size: 1.25rem;
    font-weight: 500;
    color: var(--on-surface);
    transition: color 0.25s var(--ease-soft);
  }

  .portal-card:hover .portal-title {
    color: var(--primary);
  }

  .portal-desc {
    font-size: 0.875rem;
    line-height: 1.55;
    color: var(--on-surface-variant);
    margin-top: 0.5rem;
  }

  @media (min-width: 640px) {
    .directory-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (min-width: 768px) {
    .directory-section {
      padding-block: 6rem;
    }
  }

  @media (min-width: 1024px) {
    .directory-grid {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }
</style>
