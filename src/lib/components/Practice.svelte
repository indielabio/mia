<script lang="ts">
  import { site, pad } from '../site';
  import { reveal } from '../reveal';
</script>

<section id="practice" class="section practice">
  <div class="wrap">
    <div class="head" use:reveal>
      <div class="head-copy">
        <div class="eyebrow">— 02 / Clinical Philosophy</div>
        <h2 class="h2">Integrative therapy for meaningful, lasting change.</h2>
        <p class="lede">
          Grounded in psychodynamic theory, attachment psychology, CBT, and somatic
          regulation—tailored to your pace from home.
        </p>
      </div>
      <a
        class="lift btn btn-outline"
        href={site.links.headway}
        target="_blank"
        rel="noopener noreferrer">Verify Insurance via Headway ↗</a
      >
    </div>

    <div class="pillars">
      {#each site.pillars as pillar, i (pillar.title)}
        <article class="lift pillar" use:reveal>
          <div class="pillar-tag">{pad(i)} · {pillar.tag}</div>
          <h3>{pillar.title}</h3>
          <p>{pillar.description}</p>
        </article>
      {/each}
    </div>

    <div class="focus" use:reveal>
      <div class="focus-head">
        <h3>Areas of Clinical Focus</h3>
        <span>Affirming, individualized virtual care tailored to your lived context.</span>
      </div>
      <ul class="chips">
        {#each site.focusAreas as area, i (area)}
          <li><b>{pad(i)}</b>{area}</li>
        {/each}
      </ul>
    </div>
  </div>
</section>

<style>
  .practice {
    background: var(--sand);
    border-top: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
  }

  .head {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 24px;
    flex-wrap: wrap;
    margin-bottom: 40px;
  }

  .head-copy {
    max-width: 600px;
  }

  .head-copy .lede {
    margin-top: 12px;
    max-width: 520px;
  }

  .pillars {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    margin-bottom: 40px;
  }

  .pillar {
    flex: 1 1 420px;
    background: rgba(255, 255, 255, 0.88);
    border: 1px solid var(--line);
    border-radius: 18px;
    padding: 28px;
  }

  .pillar-tag {
    font-size: 11.5px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--teal);
    font-weight: 600;
    margin-bottom: 6px;
  }

  .pillar h3 {
    font-size: 25px;
    color: var(--ink);
    margin-bottom: 10px;
  }

  .pillar p {
    font-size: 15px;
    color: var(--muted);
  }

  .focus {
    background: #fff;
    border: 1px solid var(--line);
    border-radius: 20px;
    padding: 28px 30px;
  }

  .focus-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 8px 20px;
    margin-bottom: 20px;
  }

  .focus-head h3 {
    font-size: 24px;
    color: var(--ink);
  }

  .focus-head span {
    font-size: 13.5px;
    color: var(--muted);
  }

  .chips {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .chips li {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 8px 15px;
    border-radius: 999px;
    background: var(--ground);
    border: 1px solid var(--line);
    font-size: 13.5px;
    font-weight: 400;
    color: var(--text);
  }

  .chips b {
    color: var(--teal);
    font-weight: 600;
    font-size: 12px;
  }

  @media (max-width: 480px) {
    .pillar,
    .focus {
      padding: 22px;
    }
  }
</style>
