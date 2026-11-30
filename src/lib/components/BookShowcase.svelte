<script lang="ts">
  import { site } from '../site';

  let sectionRef: HTMLElement;
  let visible = $state(false);
  let excerptOpen = $state(false);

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

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && excerptOpen) {
      excerptOpen = false;
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<section id="book" class="book-section" bind:this={sectionRef}>
  <div class="editorial-container">
    <div class="book-card reveal" class:visible>
      <div class="book-grid">
        <div class="book-visual">
          <div class="book-frame">
            <img
              src="/images/book-cover.jpg"
              alt="Stop Losing Yourself in Love: The Relationship Recovery & Self-Trust Toolkit by Mia Dessesaure, LCSW"
              class="book-image"
            />
          </div>
        </div>

        <div class="book-copy">
          <span class="label-caps book-eyebrow">{site.book.eyebrow}</span>
          <div>
            <h2 class="book-title font-serif">{site.book.title}</h2>
            <p class="book-subtitle">{site.book.subtitle}</p>
          </div>
          <p class="book-quote font-serif">{site.book.quote}</p>
          <p class="book-summary">{site.book.summary}</p>

          <div class="book-actions">
            <a
              href={site.links.amazonBook}
              class="pill-btn pill-btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Purchase on Amazon
            </a>
            <button
              type="button"
              class="pill-btn pill-btn-outline"
              onclick={() => (excerptOpen = true)}
            >
              Inside the Toolkit
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

{#if excerptOpen}
  <div class="modal-overlay" role="presentation">
    <button
      type="button"
      class="modal-backdrop"
      aria-label="Close chapter excerpt"
      onclick={() => (excerptOpen = false)}
    ></button>
    <div
      class="excerpt-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="excerpt-modal-title"
    >
      <div class="modal-header">
        <div>
          <span class="label-caps modal-eyebrow">{site.book.excerptTitle}</span>
          <h3 id="excerpt-modal-title" class="modal-title font-serif">{site.book.title}</h3>
          <p class="modal-subtitle">{site.book.subtitle}</p>
        </div>
        <button
          type="button"
          class="modal-close"
          aria-label="Close excerpt dialog"
          onclick={() => (excerptOpen = false)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div class="modal-body">
        {#each site.book.excerptParagraphs as paragraph, index (index)}
          <p>{paragraph}</p>
        {/each}
      </div>

      <div class="modal-footer">
        <span class="modal-byline label-caps">— {site.brand.fullName}</span>
        <a
          href={site.links.amazonBook}
          class="pill-btn pill-btn-primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          Purchase on Amazon
        </a>
      </div>
    </div>
  </div>
{/if}

<style>
  .book-section {
    width: 100%;
    background-color: var(--surface);
    padding-block: 2rem 5.5rem;
  }

  .book-card {
    background-color: var(--surface-container);
    border: 1px solid rgba(217, 194, 187, 0.5);
    border-radius: var(--radius-3xl);
    padding: 2rem;
  }

  .book-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 2.75rem;
    align-items: center;
  }

  .book-visual {
    display: flex;
    justify-content: center;
  }

  .book-frame {
    width: 100%;
    max-width: 19.5rem;
    border-radius: 0.35rem 0.75rem 0.75rem 0.35rem;
    overflow: hidden;
    background-color: var(--surface);
    border: 1px solid rgba(29, 27, 24, 0.1);
    box-shadow:
      -6px 14px 32px -10px rgba(29, 27, 24, 0.24),
      0 2px 6px rgba(29, 27, 24, 0.08);
  }

  .book-image {
    width: 100%;
    height: auto;
    object-fit: cover;
  }

  .book-copy {
    display: flex;
    flex-direction: column;
    gap: 1.35rem;
  }

  .book-eyebrow {
    color: var(--primary);
  }

  .book-title {
    font-size: clamp(2.1rem, 3.8vw, 3.15rem);
    font-weight: 400;
    line-height: 1.14;
    letter-spacing: -0.015em;
    color: var(--on-surface);
  }

  .book-subtitle {
    font-size: 1.05rem;
    font-weight: 500;
    color: var(--secondary);
    margin-top: 0.45rem;
  }

  .book-quote {
    font-size: clamp(1.25rem, 2vw, 1.5rem);
    font-style: italic;
    line-height: 1.55;
    color: var(--on-surface-variant);
  }

  .book-summary {
    color: var(--on-surface-variant);
    line-height: 1.75;
    max-width: 39rem;
  }

  .book-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem;
    padding-top: 0.35rem;
  }

  /* Excerpt Modal */
  .modal-overlay {
    position: fixed;
    inset: 0;
    z-index: 60;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1.5rem;
  }

  .modal-backdrop {
    position: absolute;
    inset: 0;
    background-color: rgba(29, 27, 24, 0.42);
    backdrop-filter: blur(6px);
  }

  .excerpt-modal {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 38rem;
    max-height: 85vh;
    overflow-y: auto;
    background-color: var(--surface);
    border: 1px solid rgba(217, 194, 187, 0.65);
    border-radius: var(--radius-2xl);
    padding: 2.25rem;
    box-shadow: var(--shadow-ambient);
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .modal-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
    padding-bottom: 1.25rem;
    border-bottom: 1px solid rgba(217, 194, 187, 0.45);
  }

  .modal-eyebrow {
    color: var(--secondary);
  }

  .modal-title {
    font-size: 1.75rem;
    font-weight: 400;
    color: var(--on-surface);
    margin-top: 0.35rem;
  }

  .modal-subtitle {
    font-size: 0.875rem;
    color: var(--on-surface-variant);
    margin-top: 0.2rem;
  }

  .modal-close {
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 9999px;
    border: 1px solid rgba(217, 194, 187, 0.6);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--on-surface-variant);
    flex-shrink: 0;
    transition:
      background-color 0.2s var(--ease-soft),
      color 0.2s var(--ease-soft);
  }

  .modal-close:hover {
    background-color: var(--surface-container);
    color: var(--on-surface);
  }

  .modal-close svg {
    width: 1.15rem;
    height: 1.15rem;
  }

  .modal-body {
    display: flex;
    flex-direction: column;
    gap: 1.15rem;
    color: var(--on-surface-variant);
    line-height: 1.8;
  }

  .modal-footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding-top: 1.25rem;
    border-top: 1px solid rgba(217, 194, 187, 0.45);
  }

  .modal-byline {
    color: var(--secondary);
  }

  @media (min-width: 768px) {
    .book-section {
      padding-block: 3rem 6.5rem;
    }

    .book-card {
      padding: 3.5rem;
    }
  }

  @media (min-width: 1024px) {
    .book-card {
      padding: 4rem;
    }

    .book-grid {
      grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
      gap: 3.5rem;
    }
  }
</style>
