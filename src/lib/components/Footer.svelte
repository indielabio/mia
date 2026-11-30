<script lang="ts">
  import { site } from '../site';

  const currentYear = new Date().getFullYear();
</script>

<footer class="site-footer">
  <div class="editorial-container footer-inner">
    <div class="footer-grid">
      <div class="footer-col">
        <div class="footer-brand">
          <img src="/images/logo.png" alt="Mia Dessesaure Logo" class="footer-logo" />
          <span class="footer-brand-name font-serif">{site.brand.fullName}</span>
        </div>
        <p class="footer-copy">
          Psychotherapy, somatic grounding, and relational guidance for individuals, women, and
          couples navigating anxiety, intimacy, self-sovereignty, and emotional depth.
        </p>
        <p class="label-caps footer-license">{site.brand.license}</p>
      </div>

      <div class="footer-col">
        <span class="label-caps footer-heading">Clinical Practice</span>
        <ul class="footer-list">
          <li>Private Studio &amp; Telehealth Consultation</li>
          <li>{site.contact.location}</li>
          <li>
            Studio Phone:
            <a href={site.contact.phoneHref} class="footer-link">{site.contact.phoneDisplay}</a>
          </li>
          <li>
            Appointments:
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
        <span class="label-caps footer-heading">Curated Portals &amp; Registry</span>
        <ul class="footer-list">
          <li>
            <a
              href={site.links.psychologyToday}
              class="footer-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Psychology Today Verified
            </a>
          </li>
          <li>
            <a
              href={site.links.zocdoc}
              class="footer-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Zocdoc Registry
            </a>
          </li>
          <li>
            <a
              href={site.links.headway}
              class="footer-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Headway In-Network
            </a>
          </li>
          <li>
            <a
              href={site.links.amazonBook}
              class="footer-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Amazon Monograph (“Stop Losing Yourself in Love”)
            </a>
          </li>
          <li>
            <a
              href={site.links.linkedin}
              class="footer-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn Clinical Profile
            </a>
          </li>
        </ul>
      </div>

      <div class="footer-col">
        <span class="label-caps footer-heading">Monograph &amp; Study</span>
        <p class="footer-copy">
          Mia’s published work,
          <em class="book-mention font-serif">“{site.book.title}”</em>, explores relational
          enmeshment, boundaries, and emotional sovereignty.
        </p>
        <div class="footer-cta-wrap">
          <a href="#book" class="pill-btn pill-btn-sage">Explore Monograph</a>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="legal-copy">
        <p class="label-caps copyright">
          © {currentYear}
          {site.brand.name} Psychotherapy &amp; Studio. All rights reserved.
        </p>
        <p class="advisory">
          Confidentiality &amp; Crisis Advisory: Psychotherapy services are confidential under HIPAA
          and New York State regulations. This website does not offer medical advice or emergency
          care. If you are experiencing an acute mental health crisis, please dial 988 or visit your
          nearest emergency room.
        </p>
      </div>
    </div>
  </div>
</footer>

<style>
  .site-footer {
    width: 100%;
    background-color: var(--surface-container-low);
    border-top: 1px solid rgba(217, 194, 187, 0.45);
    color: var(--on-surface);
  }

  .footer-inner {
    padding-top: 4.5rem;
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
    gap: 0.85rem;
  }

  .footer-brand {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .footer-logo {
    height: 2.25rem;
    width: auto;
    object-fit: contain;
  }

  .footer-brand-name {
    font-size: 1.35rem;
    font-weight: 500;
    color: var(--on-surface);
    line-height: 1.2;
  }

  .footer-heading {
    color: var(--on-surface);
  }

  .footer-copy {
    font-size: 0.875rem;
    line-height: 1.65;
    color: var(--on-surface-variant);
  }

  .footer-license {
    color: var(--secondary);
    padding-top: 0.35rem;
  }

  .footer-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    font-size: 0.875rem;
    color: var(--on-surface-variant);
  }

  .footer-link {
    transition: color 0.2s var(--ease-soft);
  }

  .footer-link:hover {
    color: var(--primary);
  }

  .footer-link.underline {
    text-decoration: underline;
    text-underline-offset: 4px;
  }

  .book-mention {
    font-style: normal;
    color: var(--on-surface);
    font-size: 1rem;
  }

  .footer-cta-wrap {
    padding-top: 0.35rem;
  }

  .footer-bottom {
    margin-top: 3.5rem;
    padding-top: 2rem;
    border-top: 1px solid rgba(217, 194, 187, 0.45);
  }

  .legal-copy {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .copyright {
    color: var(--on-surface-variant);
  }

  .advisory {
    font-size: 0.78rem;
    line-height: 1.55;
    color: var(--outline);
    max-width: 48rem;
  }

  @media (min-width: 768px) {
    .footer-inner {
      padding-top: 5.5rem;
      padding-bottom: 4rem;
    }

    .footer-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 3rem;
    }
  }

  @media (min-width: 1024px) {
    .footer-grid {
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 2.75rem;
    }
  }
</style>
