<script lang="ts">
  import { site } from '../site';
</script>

<footer class="footer">
  <div class="wrap">
    <div class="cols">
      <div class="col brand">
        <div class="brand-name">{site.brand.fullName}</div>
        <p>
          Online psychotherapy, somatic grounding, and relational guidance for adults, women, and
          couples across New York State.
        </p>
      </div>
      <div class="col">
        <h3>Online Practice</h3>
        <div class="stack">
          <span>100% Virtual Telehealth (NY State)</span>
          <a href={site.contact.phoneHref}>Phone: {site.contact.phoneDisplay}</a>
          <a href={site.links.headway} target="_blank" rel="noopener noreferrer"
            >Book via Headway ↗</a
          >
          <span>Hours: {site.contact.hours}</span>
        </div>
      </div>
      <div class="col">
        <h3>Verified Portals</h3>
        <div class="stack">
          {#each site.portals as p (p.name)}
            <a href={p.href} target="_blank" rel="noopener noreferrer">{p.name} ↗</a>
          {/each}
        </div>
      </div>
      <div class="col">
        <h3>Published Work</h3>
        <p class="work">“{site.book.title}” — {site.book.subtitle}.</p>
        <a class="mint" href={site.links.amazonBook} target="_blank" rel="noopener noreferrer"
          >Order on Amazon ↗</a
        >
      </div>
    </div>
    <div class="legal">
      <p>
        <strong>Confidentiality &amp; Crisis Advisory:</strong> Psychotherapy services are
        confidential under HIPAA and New York State regulations. This website does not provide
        medical advice or emergency services. If you are experiencing a mental health crisis, please
        dial
        <strong>988</strong> or visit your nearest emergency room.
      </p>
      <p>© {new Date().getFullYear()} Mia Dessesaure Psychotherapy. All rights reserved.</p>
    </div>
  </div>
</footer>

<style>
  .footer {
    background: var(--ink);
    color: rgba(255, 255, 255, 0.84);
    padding: 60px 0 38px;
    font-size: 13.5px;
    font-weight: 400;
  }

  .cols {
    display: flex;
    flex-wrap: wrap;
    gap: 32px;
    padding-bottom: 36px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.14);
    margin-bottom: 24px;
  }

  .col {
    flex: 1 1 190px;
  }

  .brand {
    flex: 1.3 1 260px;
  }

  .brand p {
    max-width: 310px;
  }

  .brand-name {
    font-family: var(--font-serif);
    font-size: 24px;
    color: #fff;
    margin-bottom: 10px;
  }

  h3 {
    font-family: inherit;
    font-size: 11.5px;
    font-weight: 600;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.7);
    margin-bottom: 14px;
  }

  .stack {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .work {
    margin-bottom: 10px;
  }

  .mint {
    color: #9ef0e6;
  }

  .legal {
    font-size: 12.5px;
    color: rgba(255, 255, 255, 0.72);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .legal strong {
    font-weight: 600;
  }
</style>
