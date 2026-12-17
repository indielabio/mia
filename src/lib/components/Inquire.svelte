<script lang="ts">
  import { site } from '../site';
  import { reveal } from '../reveal';

  const options = [
    {
      title: 'Request Consultation via Headway',
      sub: 'Verify insurance & pick a time instantly',
      action: 'Book ↗',
      href: site.links.headway,
      external: true,
    },
    {
      title: 'Schedule Directly on Zocdoc',
      sub: 'See real-time virtual openings',
      action: 'Book ↗',
      href: site.links.zocdoc,
      external: true,
    },
    {
      title: `Call ${site.contact.phoneDisplay}`,
      sub: '100% Online Across NY · By Appointment Only',
      action: 'Call →',
      href: site.contact.phoneHref,
      external: false,
    },
  ];

  const steps = [
    {
      title: 'Reach out',
      text: 'Book through Headway or Zocdoc, or call to leave a brief message.',
    },
    {
      title: 'Free 15-minute call',
      text: 'Share what brings you here, ask questions, and confirm your insurance benefits.',
    },
    {
      title: 'Begin from home',
      text: 'If it feels aligned, schedule your first secure video session anywhere in New York.',
    },
  ];
</script>

<section id="inquire" class="section">
  <div class="wrap row">
    <div class="copy" use:reveal>
      <div class="eyebrow">— 05 / Begin Your Journey</div>
      <h2 class="h2 title">Begin a quiet, meaningful conversation.</h2>
      <p class="lede intro">
        Start with a free 15-minute introductory consultation to share what brings you here, confirm
        insurance benefits, and see if working together feels aligned.
      </p>
      <div class="options">
        {#each options as o (o.title)}
          <a
            class="lift option"
            href={o.href}
            target={o.external ? '_blank' : undefined}
            rel={o.external ? 'noopener noreferrer' : undefined}
          >
            <span>
              <span class="option-title">{o.title}</span>
              <span class="option-sub">{o.sub}</span>
            </span>
            <span class="option-action">{o.action}</span>
          </a>
        {/each}
      </div>
    </div>

    <div class="card" use:reveal>
      <h3>Request a Free Consultation</h3>
      <p class="card-intro">
        Choosing a therapist is a personal decision. Here is what to expect from your first step.
      </p>
      <ol class="steps">
        {#each steps as step, i (step.title)}
          <li>
            <span class="step-num" aria-hidden="true">{i + 1}</span>
            <span>
              <span class="step-title">{step.title}</span>
              <span class="step-text">{step.text}</span>
            </span>
          </li>
        {/each}
      </ol>
      <a
        class="lift btn btn-ink full"
        href={site.links.headway}
        target="_blank"
        rel="noopener noreferrer">Request My Free Consultation ↗</a
      >
      <p class="fine">
        For your privacy, avoid sharing sensitive medical details by message. Not monitored for
        emergencies.
      </p>
    </div>
  </div>
</section>

<style>
  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 48px;
    align-items: flex-start;
  }

  .copy {
    flex: 1 1 380px;
    min-width: 0;
  }

  .title {
    font-size: clamp(34px, 3.6vw, 50px);
    margin-bottom: 14px;
  }

  .intro {
    margin-bottom: 26px;
    max-width: 440px;
  }

  .options {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .option {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    padding: 18px 20px;
    background: #fff;
    border: 1px solid var(--line);
    border-radius: 14px;
  }

  .option-title {
    display: block;
    font-size: 15px;
    font-weight: 500;
    color: var(--ink);
  }

  .option-sub {
    display: block;
    font-size: 13px;
    color: var(--muted);
    margin-top: 2px;
  }

  .option-action {
    color: var(--teal);
    font-size: 14px;
    font-weight: 600;
    white-space: nowrap;
  }

  .card {
    flex: 1.1 1 420px;
    min-width: 0;
    background: #fff;
    border: 1px solid var(--line);
    border-radius: 22px;
    padding: clamp(24px, 3.6vw, 40px);
    box-shadow: 0 18px 46px rgba(17, 53, 66, 0.06);
  }

  .card h3 {
    font-size: 29px;
    color: var(--ink);
    margin-bottom: 6px;
  }

  .card-intro {
    font-size: 14px;
    color: var(--muted);
    margin-bottom: 22px;
  }

  .steps {
    list-style: none;
    margin: 0 0 26px;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .steps li {
    display: flex;
    gap: 16px;
    align-items: flex-start;
  }

  .step-num {
    flex: 0 0 36px;
    height: 36px;
    border-radius: 50%;
    background: var(--mist);
    color: var(--ink);
    font-family: var(--font-serif);
    font-size: 19px;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .step-title {
    display: block;
    font-size: 15px;
    font-weight: 500;
    color: var(--ink);
  }

  .step-text {
    display: block;
    font-size: 14px;
    color: var(--muted);
    margin-top: 2px;
  }

  .full {
    width: 100%;
  }

  .fine {
    font-size: 12px;
    color: var(--muted);
    margin-top: 12px;
  }
</style>
