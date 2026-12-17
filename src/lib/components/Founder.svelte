<script lang="ts">
  import { site } from '../site';
  import { reveal } from '../reveal';
</script>

<section id="founder" class="section">
  <div class="wrap row">
    <div class="portrait" use:reveal>
      <img
        src="/images/headshot.jpg"
        alt={site.brand.fullName}
        width="683"
        height="1024"
        loading="lazy"
      />
      <div class="badge">
        <div>
          <div class="badge-name">{site.brand.fullName}</div>
          <div class="badge-role">Founder · Author · NY Telehealth</div>
        </div>
        <a class="lift badge-cta" href="#inquire">Consult</a>
      </div>
    </div>

    <div class="copy" use:reveal>
      <div class="eyebrow">— 01 / The Founder</div>
      <h2 class="h2">A quiet, nonjudgmental space where you feel genuinely seen.</h2>
      <blockquote>
        “My mission is to provide a safe, nonjudgmental space where you can feel seen and
        supported—so we can work together toward clarity, balance, and a more peaceful version of
        yourself.”
      </blockquote>
      <p class="lede">
        Whether you are navigating relational anxiety, life transitions, burnout, or longstanding
        patterns that no longer serve you, therapy with Mia honors both your lived history and your
        innate capacity for wholeness.
      </p>
      <p class="lede second">
        Drawing on over eight years of clinical practice across New York, Mia integrates
        psychodynamic insight, CBT, mindfulness, and strengths-based relational work—meeting adults,
        women, and couples online with warmth and clinical rigor.
      </p>
      <div class="stats">
        {#each site.stats as stat (stat.value)}
          <div>
            <div class="stat-value">{stat.value}</div>
            <div class="stat-label">{stat.label}</div>
          </div>
        {/each}
      </div>
      <a class="lift btn btn-ink cta" href="#inquire">Schedule an Introductory Call →</a>
    </div>
  </div>
</section>

<style>
  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 56px;
    align-items: center;
  }

  .portrait {
    flex: 1 1 320px;
    max-width: 460px;
    margin: 0 auto;
    position: relative;
    border-radius: 22px;
    overflow: hidden;
    box-shadow: 0 22px 50px rgba(17, 53, 66, 0.12);
    border: 1px solid rgba(166, 139, 91, 0.22);
  }

  .portrait img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 3 / 4;
    object-fit: cover;
    object-position: 50% 12%;
    background: linear-gradient(155deg, #eae4d9 0%, #d4e3e3 100%);
  }

  .badge {
    position: absolute;
    left: 16px;
    right: 16px;
    bottom: 16px;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 14px;
    padding: 13px 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }

  .badge-name {
    font-family: var(--font-serif);
    font-size: 19px;
    font-weight: 600;
    color: var(--ink);
    line-height: 1.15;
  }

  .badge-role {
    font-size: 12px;
    color: var(--muted);
    margin-top: 2px;
  }

  .badge-cta {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 18px;
    border-radius: 999px;
    background: var(--ink);
    color: #fff;
    font-size: 12.5px;
    font-weight: 500;
  }

  .copy {
    flex: 1.3 1 420px;
    min-width: 0;
  }

  blockquote {
    font-family: var(--font-serif);
    font-size: clamp(22px, 2.2vw, 29px);
    font-style: italic;
    color: var(--ink);
    line-height: 1.38;
    padding-left: 18px;
    border-left: 2px solid var(--teal-bright);
    margin: 20px 0 24px;
  }

  .second {
    margin-top: 14px;
  }

  .stats {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
    margin: 26px 0 30px;
    padding-top: 22px;
    border-top: 1px solid var(--line);
  }

  .stat-value {
    font-family: var(--font-serif);
    font-size: 23px;
    font-weight: 600;
    color: var(--ink);
    line-height: 1.1;
    margin-bottom: 3px;
  }

  .stat-label {
    font-size: 12.5px;
    color: var(--muted);
    line-height: 1.35;
  }

  .cta {
    box-shadow: 0 10px 26px rgba(17, 53, 66, 0.2);
  }
</style>
