<script lang="ts">
  import { site } from '../site';
  import { reveal } from '../reveal';

  let backUp = $state(false);
</script>

<section id="book" class="section book">
  <div class="wrap row">
    <div class="stage-col" use:reveal>
      <div class="stage-inner">
        <div class="stage">
          <button
            type="button"
            class="cover back"
            class:up={backUp}
            onclick={() => (backUp = true)}
            aria-label="Show the back cover"
            aria-pressed={backUp}
          >
            <div class="back-face">
              {#each site.book.backCover as para (para)}
                <p>{para}</p>
              {/each}
              <p class="back-sign">{site.brand.fullName}</p>
            </div>
          </button>
          <button
            type="button"
            class="cover front"
            class:up={!backUp}
            onclick={() => (backUp = false)}
            aria-label="Show the front cover"
            aria-pressed={!backUp}
          >
            <img
              src="/images/book-front.jpg"
              alt="{site.book.title}: {site.book.subtitle} — front cover"
              width="1000"
              height="1293"
              loading="lazy"
            />
          </button>
        </div>
        <p class="hint">Tap the cover behind to bring it forward</p>
      </div>
    </div>

    <div class="copy" use:reveal>
      <div class="eyebrow light">— 03 / Published Workbook · {site.book.isbn}</div>
      <h2 class="h2 title">{site.book.title}</h2>
      <p class="quote">{site.book.quote}</p>
      <p class="summary">{site.book.summary}</p>
      <dl class="specs">
        <div>
          <dt>Format</dt>
          <dd>Therapist-Informed Workbook &amp; Toolkit</dd>
        </div>
        <div>
          <dt>Focus</dt>
          <dd>Boundaries, Self-Trust &amp; Relationship Recovery</dd>
        </div>
      </dl>
      <div class="actions">
        <a
          class="lift btn btn-white"
          href={site.links.amazonBook}
          target="_blank"
          rel="noopener noreferrer">Order on Amazon ↗</a
        >
        <a class="lift btn btn-outline-light" href="#inquire">Request a Consultation</a>
      </div>
    </div>
  </div>
</section>

<style>
  .book {
    background: linear-gradient(135deg, #103744 0%, #194f5c 58%, #21636c 100%);
    color: #fff;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 52px;
    align-items: center;
  }

  .stage-col {
    flex: 1 1 260px;
    display: flex;
    justify-content: center;
  }

  .stage-inner {
    width: 100%;
    max-width: 360px;
  }

  .stage {
    position: relative;
    width: 100%;
    aspect-ratio: 1 / 1.24;
  }

  .cover {
    position: absolute;
    left: 0;
    top: 0;
    width: 78%;
    aspect-ratio: 1000 / 1293;
    padding: 0;
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 6px 14px 14px 6px;
    overflow: hidden;
    background: #7aa65a;
    cursor: pointer;
    box-shadow:
      -8px 0 18px rgba(0, 0, 0, 0.25),
      0 24px 50px rgba(4, 18, 24, 0.48);
    transform: translate(27%, 0) rotate(5deg) scale(0.92);
    z-index: 1;
    transition:
      transform 0.75s cubic-bezier(0.3, 0.7, 0.2, 1),
      z-index 0s 0.28s;
  }

  .cover.up {
    transform: translate(0, 4%) rotate(0deg) scale(1);
    z-index: 2;
  }

  @media (prefers-reduced-motion: reduce) {
    .cover {
      transition: none;
    }
  }

  .cover img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .back-face {
    height: 100%;
    padding: 12% 11%;
    display: flex;
    flex-direction: column;
    gap: 10px;
    background: linear-gradient(160deg, #8bb86a 0%, #6f9d50 100%);
    color: #14210f;
    text-align: left;
    font-family: var(--font-sans);
    font-size: clamp(10px, 1.1vw, 12.5px);
    font-weight: 500;
    line-height: 1.5;
  }

  .back-sign {
    margin-top: auto;
    font-weight: 600;
    letter-spacing: 0.04em;
  }

  .hint {
    margin-top: 14px;
    font-size: 12.5px;
    font-weight: 400;
    color: var(--mint);
    text-align: center;
  }

  .copy {
    flex: 1.6 1 440px;
    min-width: 0;
  }

  .eyebrow.light {
    color: var(--mint);
  }

  .title {
    color: #fff;
    font-size: clamp(32px, 3.4vw, 48px);
    margin-bottom: 10px;
  }

  .quote {
    font-family: var(--font-serif);
    font-size: 24px;
    font-style: italic;
    color: #d6f2ef;
    margin-bottom: 14px;
  }

  .summary {
    font-size: 15.5px;
    font-weight: 400;
    color: rgba(255, 255, 255, 0.9);
    max-width: 560px;
    margin-bottom: 24px;
  }

  .specs {
    display: flex;
    flex-wrap: wrap;
    gap: 16px 32px;
    margin: 0 0 28px;
    padding: 16px 0;
    border-top: 1px solid rgba(255, 255, 255, 0.16);
    border-bottom: 1px solid rgba(255, 255, 255, 0.16);
  }

  .specs > div {
    flex: 1 1 220px;
  }

  dt {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--mint);
    margin-bottom: 4px;
  }

  dd {
    margin: 0;
    font-size: 14px;
    font-weight: 400;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }
</style>
