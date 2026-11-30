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
  <div class="atelier-wrap">
    <div class="chapter-bar reveal" class:visible>
      <span class="micro-label chapter-num">03 / {site.book.eyebrow}</span>
      <span class="micro-label chapter-meta">{site.book.isbn}</span>
    </div>

    <div class="book-spread">
      <figure class="book-plate reveal" class:visible>
        <div class="plate-frame">
          <img
            src="/images/book-cover.jpg"
            alt="Stop Losing Yourself in Love: The Relationship Recovery & Self-Trust Toolkit by Mia Dessesaure, LCSW on travertine pedestal"
            class="plate-img"
          />
        </div>
        <figcaption class="plate-caption">
          <span class="micro-label">Plate 03 — Published Edition</span>
          <span class="micro-label caption-dim">{site.brand.fullName}</span>
        </figcaption>
      </figure>

      <div class="book-editorial reveal reveal-delay-1" class:visible>
        <div class="book-title-group">
          <h2 class="book-title font-serif">
            Stop Losing Yourself <em class="nowrap">in Love</em>
          </h2>
          <p class="book-subtitle micro-label">{site.book.subtitle}</p>
        </div>

        <blockquote class="book-quote font-serif">{site.book.quote}</blockquote>

        <p class="book-summary">{site.book.summary}</p>

        <dl class="book-specs">
          <div>
            <dt class="micro-label">Format</dt>
            <dd>Therapist-Informed Workbook &amp; Toolkit</dd>
          </div>
          <div>
            <dt class="micro-label">Focus</dt>
            <dd>Boundaries, Self-Trust &amp; Relationship Recovery</dd>
          </div>
        </dl>

        <div class="book-actions">
          <a
            href={site.links.amazonBook}
            class="atelier-btn atelier-btn-ink"
            target="_blank"
            rel="noopener noreferrer"
          >
            Order on Amazon
          </a>
          <button type="button" class="atelier-link" onclick={() => (excerptOpen = true)}>
            <span>Read Inside the Toolkit</span>
            <span aria-hidden="true">→</span>
          </button>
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
      aria-label="Close book preview"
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
          <span class="micro-label modal-eyebrow">{site.book.excerptTitle}</span>
          <h3 id="excerpt-modal-title" class="modal-title font-serif">{site.book.title}</h3>
          <p class="modal-subtitle">{site.book.subtitle}</p>
        </div>
        <button
          type="button"
          class="modal-close"
          aria-label="Close dialog"
          onclick={() => (excerptOpen = false)}
        >
          ×
        </button>
      </div>

      <div class="modal-body">
        {#each site.book.excerptParagraphs as paragraph, index (index)}
          <p>{paragraph}</p>
        {/each}
      </div>

      <div class="modal-footer">
        <span class="modal-byline micro-label">{site.book.isbn}</span>
        <a
          href={site.links.amazonBook}
          class="atelier-btn atelier-btn-terracotta"
          target="_blank"
          rel="noopener noreferrer"
        >
          Order on Amazon
        </a>
      </div>
    </div>
  </div>
{/if}

<style>
  .book-section {
    width: 100%;
    background-color: var(--paper);
    padding-block: 6rem;
  }

  .chapter-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding-bottom: 1.25rem;
    border-bottom: 1px solid var(--hairline);
    margin-bottom: 3.75rem;
  }

  .chapter-num {
    color: var(--terracotta);
  }

  .chapter-meta {
    color: var(--ink-muted);
  }

  .book-spread {
    display: grid;
    grid-template-columns: 1fr;
    gap: 3.5rem;
    align-items: center;
  }

  .book-plate {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    width: 100%;
    max-width: 31rem;
  }

  .plate-frame {
    overflow: hidden;
    background-color: var(--paper-stone);
    border-radius: 3px;
    border: 1px solid var(--hairline);
  }

  .plate-img {
    width: 100%;
    height: auto;
    object-fit: cover;
    transition: transform 0.9s var(--ease-atelier);
  }

  .book-plate:hover .plate-img {
    transform: scale(1.025);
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

  .book-editorial {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  .book-title {
    font-size: clamp(2.6rem, 4.8vw, 4.35rem);
    font-weight: 300;
    line-height: 1.05;
    letter-spacing: -0.025em;
    color: var(--ink);
  }

  .book-title em {
    font-style: italic;
    color: var(--terracotta);
  }

  .nowrap {
    white-space: nowrap;
  }

  .book-subtitle {
    color: var(--sage);
    margin-top: 1rem;
  }

  .book-quote {
    font-size: clamp(1.5rem, 2.2vw, 1.95rem);
    font-style: italic;
    font-weight: 400;
    line-height: 1.4;
    color: var(--ink);
    padding-left: 1.4rem;
    border-left: 1.5px solid var(--terracotta);
  }

  .book-summary {
    color: var(--ink-soft);
    line-height: 1.82;
    max-width: 36rem;
  }

  .book-specs {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
    gap: 1.25rem;
    padding-block: 1.5rem;
    border-top: 1px solid var(--hairline);
    border-bottom: 1px solid var(--hairline);
  }

  .book-specs dt {
    color: var(--ink-muted);
    margin-bottom: 0.3rem;
  }

  .book-specs dd {
    margin: 0;
    font-size: 0.92rem;
    color: var(--ink);
  }

  .book-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1.5rem 2.25rem;
    padding-top: 0.25rem;
  }

  /* Modal */
  .modal-overlay {
    position: fixed;
    inset: 0;
    z-index: 70;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1.5rem;
  }

  .modal-backdrop {
    position: absolute;
    inset: 0;
    background-color: rgba(26, 23, 20, 0.5);
    backdrop-filter: blur(6px);
  }

  .excerpt-modal {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 40rem;
    max-height: 85vh;
    overflow-y: auto;
    background-color: var(--paper-bright);
    border: 1px solid var(--hairline-strong);
    border-radius: 3px;
    padding: 2.5rem;
    box-shadow: var(--shadow-float);
    display: flex;
    flex-direction: column;
    gap: 1.75rem;
  }

  .modal-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1.25rem;
    padding-bottom: 1.35rem;
    border-bottom: 1px solid var(--hairline);
  }

  .modal-eyebrow {
    color: var(--terracotta);
  }

  .modal-title {
    font-size: 2.15rem;
    font-weight: 400;
    line-height: 1.1;
    color: var(--ink);
    margin-top: 0.45rem;
  }

  .modal-subtitle {
    font-size: 0.88rem;
    color: var(--ink-muted);
    margin-top: 0.3rem;
  }

  .modal-close {
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 9999px;
    border: 1px solid var(--hairline-strong);
    font-family: var(--font-serif);
    font-size: 1.65rem;
    line-height: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--ink-soft);
    flex-shrink: 0;
    transition:
      background-color 0.25s var(--ease-soft),
      color 0.25s var(--ease-soft);
  }

  .modal-close:hover {
    background-color: var(--ink);
    color: var(--paper-bright);
  }

  .modal-body {
    display: flex;
    flex-direction: column;
    gap: 1.15rem;
    color: var(--ink-soft);
    line-height: 1.85;
  }

  .modal-footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding-top: 1.35rem;
    border-top: 1px solid var(--hairline);
  }

  .modal-byline {
    color: var(--sage);
  }

  @media (min-width: 768px) {
    .book-section {
      padding-block: 8rem;
    }

    .chapter-bar {
      margin-bottom: 4.5rem;
    }
  }

  @media (min-width: 1024px) {
    .book-spread {
      grid-template-columns: minmax(0, 5.5fr) minmax(0, 6.5fr);
      gap: 5.5rem;
    }
  }
</style>
