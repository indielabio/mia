<script lang="ts">
  import { site } from '../site';

  const currentYear = new Date().getFullYear();
</script>

<footer class="site-footer">
  <div class="atelier-wrap footer-inner">
    <div class="footer-grid">
      <div class="footer-col footer-col-brand">
        <div class="footer-brand">
          <img src="/images/logo.png" alt="Mia Dessesaure Logo" class="footer-logo" />
          <span class="footer-brand-name font-serif">{site.brand.fullName}</span>
        </div>
        <p class="footer-copy">
          Psychotherapy, somatic grounding, and relational guidance for adults, women, and couples
          navigating anxiety, intimacy, self-sovereignty, and emotional depth.
        </p>
        <p class="micro-label footer-license">{site.brand.license}</p>
      </div>

      <div class="footer-col">
        <span class="micro-label footer-heading">Clinical Practice</span>
        <ul class="footer-list">
          <li>Private Studio &amp; Telehealth</li>
          <li>{site.contact.location}</li>
          <li>
            Phone:
            <a href={site.contact.phoneHref} class="footer-link">{site.contact.phoneDisplay}</a>
          </li>
          <li>
            Scheduling:
            <a
              href={site.links.booking}
              class="footer-link underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book via Headway
            </a>
          </li>
          <li>Hours: {site.contact.hours}</li>
        </ul>
      </div>

      <div class="footer-col">
        <span class="micro-label footer-heading">Verified Portals</span>
        <ul class="footer-list">
          {#each site.directories as portal (portal.index)}
            <li>
              <a href={portal.href} class="footer-link" target="_blank" rel="noopener noreferrer">
                {portal.title} ↗
              </a>
            </li>
          {/each}
        </ul>
      </div>

      <div class="footer-col">
        <span class="micro-label footer-heading">Published Work</span>
        <p class="footer-copy">
          <em class="book-mention font-serif">“{site.book.title}”</em> — {site.book.subtitle}.
        </p>
        <div class="footer-cta-wrap">
          <a
            href={site.links.amazonBook}
            class="footer-book-link micro-label"
            target="_blank"
            rel="noopener noreferrer"
          >
            Order on Amazon ↗
          </a>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <p class="micro-label copyright">
        © {currentYear}
        {site.brand.name} Psychotherapy &amp; Studio. All rights reserved.
      </p>
      <p class="advisory">
        Confidentiality &amp; Crisis Advisory: Psychotherapy services are confidential under HIPAA
        and New York State regulations. This website does not provide medical advice or emergency
        services. If you are experiencing a mental health crisis, please dial 988 or visit your
        nearest emergency room.
      </p>
    </div>
  </div>
</footer>

<style>
  .site-footer {
    width: 100%;
    background-color: var(--espresso);
    color: var(--espresso-ink);
    border-top: 1px solid var(--espresso-border);
  }

  .footer-inner {
    padding-top: 5rem;
    padding-bottom: 3.5rem;
  }

  .footer-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 2.75rem;
  }

  .footer-col {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
  }

  .footer-brand {
    display: flex;
    align-items: center;
    gap: 0.85rem;
  }

  .footer-logo {
    height: 2.2rem;
    width: auto;
    object-fit: contain;
    filter: brightness(1.15);
  }

  .footer-brand-name {
    font-size: 1.55rem;
    font-weight: 400;
    color: var(--espresso-ink);
    line-height: 1.1;
  }

  .footer-heading {
    color: var(--terracotta-light);
  }

  .footer-copy {
    font-size: 0.875rem;
    line-height: 1.7;
    color: var(--espresso-muted);
  }

  .footer-license {
    color: var(--sage-muted);
    padding-top: 0.35rem;
  }

  .footer-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
    font-size: 0.875rem;
    color: var(--espresso-muted);
  }

  .footer-link {
    transition: color 0.25s var(--ease-soft);
  }

  .footer-link:hover {
    color: var(--terracotta-light);
  }

  .footer-link.underline {
    text-decoration: underline;
    text-underline-offset: 4px;
  }

  .book-mention {
    font-style: italic;
    color: var(--espresso-ink);
    font-size: 1.15rem;
  }

  .footer-cta-wrap {
    padding-top: 0.35rem;
  }

  .footer-book-link {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    color: var(--espresso-ink);
    padding-bottom: 0.3rem;
    border-bottom: 1px solid var(--terracotta-light);
    transition: color 0.25s var(--ease-soft);
  }

  .footer-book-link:hover {
    color: var(--terracotta-light);
  }

  .footer-bottom {
    margin-top: 4rem;
    padding-top: 2rem;
    border-top: 1px solid var(--espresso-border);
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .copyright {
    color: var(--espresso-muted);
  }

  .advisory {
    font-size: 0.76rem;
    line-height: 1.6;
    color: rgba(184, 174, 161, 0.72);
    max-width: 52rem;
  }

  @media (min-width: 768px) {
    .footer-inner {
      padding-top: 6rem;
      padding-bottom: 4rem;
    }

    .footer-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 3rem;
    }
  }

  @media (min-width: 1024px) {
    .footer-grid {
      grid-template-columns: 1.35fr 1fr 1fr 1fr;
      gap: 3rem;
    }
  }
</style>
