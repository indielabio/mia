<script lang="ts">
  import { onMount } from 'svelte';
  import { site } from '../site';
  import { startOcean } from '../ocean';

  let canvas: HTMLCanvasElement;
  const motionQuery =
    typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
  let paused = $state(motionQuery?.matches ?? false);
  let userToggled = false;

  onMount(() => {
    const stop = startOcean(canvas, () => paused);
    const onChange = (e: MediaQueryListEvent) => {
      if (!userToggled) paused = e.matches;
    };
    motionQuery?.addEventListener('change', onChange);
    return () => {
      stop();
      motionQuery?.removeEventListener('change', onChange);
    };
  });

  function toggle() {
    userToggled = true;
    paused = !paused;
  }

  const motionLabel = $derived(paused ? 'Resume waves' : 'Pause waves');
</script>

<section id="top" class="hero">
  <canvas bind:this={canvas} aria-hidden="true" class="ocean"></canvas>
  <div class="scrim" aria-hidden="true"></div>

  <header class="header">
    <div class="wrap header-inner">
      <a href="#top" class="brand">
        <span class="brand-name">{site.brand.fullName}</span>
        <span class="brand-tag">{site.brand.tagline}</span>
      </a>
      <nav class="navlinks" aria-label="Primary">
        {#each site.navLinks as link (link.href)}
          <a href={link.href}>{link.label}</a>
        {/each}
      </nav>
      <div class="header-actions">
        <a class="navphone" href={site.contact.phoneHref}>{site.contact.phoneDisplay}</a>
        <a class="lift header-cta" href="#inquire">Book Consultation</a>
      </div>
    </div>
  </header>

  <div class="wrap hero-body">
    <div class="hero-copy">
      <h1>Cultivating sovereignty, emotional depth, and <em>quiet peace.</em></h1>
      <p class="hero-lede">
        Virtual relational &amp; somatic psychotherapy for adults, women, and couples across New
        York—untangling anxiety, rebuilding self-trust, and finding balance from home.
      </p>
      <div class="hero-actions">
        <a class="lift btn btn-white hero-primary" href="#inquire">Request a Consultation →</a>
        <a
          class="lift btn hero-secondary"
          href={site.links.headway}
          target="_blank"
          rel="noopener noreferrer">Verify Insurance on Headway ↗</a
        >
      </div>
      <p class="hero-note">Accepting NY online clients · Free 15-min introductory call</p>
    </div>
  </div>

  <button
    type="button"
    class="motion"
    onclick={toggle}
    aria-label={motionLabel}
    title={motionLabel}
  >
    <span class="motion-dot">
      {#if paused}
        <svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" fill="currentColor"
          ><path
            d="M2.5 1.2v7.6a.5.5 0 0 0 .76.43l6.1-3.8a.5.5 0 0 0 0-.86l-6.1-3.8a.5.5 0 0 0-.76.43z"
          ></path></svg
        >
      {:else}
        <svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" fill="currentColor"
          ><rect x="1.5" y="1" width="2.5" height="8" rx=".6"></rect><rect
            x="6"
            y="1"
            width="2.5"
            height="8"
            rx=".6"
          ></rect></svg
        >
      {/if}
    </span>
  </button>
</section>

<style>
  .hero {
    position: relative;
    min-height: 780px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    overflow: hidden;
    background: linear-gradient(180deg, #2d7db3 0%, #7ec2db 44%, #1a8e94 60%, #0d4a58 100%);
    padding: 140px 0 96px;
  }

  .ocean {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
  }

  .scrim {
    position: absolute;
    inset: 0;
    pointer-events: none;
    background:
      radial-gradient(
        ellipse 72% 86% at 24% 52%,
        rgba(9, 36, 46, 0.58) 0%,
        rgba(9, 36, 46, 0.26) 60%,
        rgba(9, 36, 46, 0.05) 100%
      ),
      linear-gradient(
        180deg,
        rgba(9, 36, 46, 0.3) 0%,
        rgba(9, 36, 46, 0) 35%,
        rgba(9, 36, 46, 0.36) 100%
      );
  }

  .header {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    padding: 22px 0;
    z-index: 3;
  }

  .header-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    color: #fff;
  }

  .brand {
    display: flex;
    flex-direction: column;
    text-shadow: 0 2px 12px rgba(8, 30, 40, 0.35);
  }

  .brand-name {
    font-family: var(--font-serif);
    font-size: 23px;
    font-weight: 600;
    line-height: 1.05;
    white-space: nowrap;
  }

  .brand-tag {
    font-size: 10.5px;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    margin-top: 3px;
    white-space: nowrap;
    font-weight: 400;
  }

  .navlinks {
    display: flex;
    gap: 26px;
    font-size: 14px;
    font-weight: 400;
    text-shadow: 0 1px 10px rgba(8, 30, 40, 0.4);
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .navphone {
    font-size: 13.5px;
    font-weight: 400;
    white-space: nowrap;
    text-shadow: 0 1px 10px rgba(8, 30, 40, 0.4);
  }

  .header-cta {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 20px;
    border-radius: 999px;
    background: #fff;
    color: var(--ink);
    font-size: 13.5px;
    font-weight: 600;
    white-space: nowrap;
    box-shadow: 0 6px 20px rgba(8, 30, 40, 0.2);
  }

  .hero-body {
    position: relative;
    z-index: 2;
    width: 100%;
    color: #fff;
  }

  .hero-copy {
    max-width: 640px;
  }

  h1 {
    font-size: clamp(40px, 5.4vw, 73px);
    font-weight: 400;
    margin-bottom: 20px;
    text-shadow: 0 6px 28px rgba(7, 29, 38, 0.34);
    animation: rise 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) 0.12s backwards;
  }

  .hero-lede {
    font-size: 17px;
    font-weight: 400;
    max-width: 530px;
    margin-bottom: 30px;
    text-shadow: 0 2px 14px rgba(7, 29, 38, 0.4);
    animation: rise 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) 0.23s backwards;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 22px;
    animation: rise 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) 0.34s backwards;
  }

  .hero-primary {
    box-shadow: 0 14px 34px rgba(8, 32, 42, 0.26);
  }

  .hero-secondary {
    background: rgba(11, 38, 48, 0.44);
    border-color: rgba(255, 255, 255, 0.55);
    color: #fff;
  }

  .hero-note {
    font-size: 13.5px;
    font-weight: 400;
    text-shadow: 0 1px 10px rgba(7, 29, 38, 0.4);
    animation: rise 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) 0.45s backwards;
  }

  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(16px);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    h1,
    .hero-lede,
    .hero-actions,
    .hero-note {
      animation: none;
    }
  }

  .motion {
    position: absolute;
    right: 16px;
    bottom: 14px;
    z-index: 3;
    width: 44px;
    height: 44px;
    padding: 0;
    border: none;
    background: transparent;
    color: #fff;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .motion-dot {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: rgba(10, 38, 48, 0.5);
    border: 1px solid rgba(255, 255, 255, 0.4);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  @media (max-width: 900px) {
    .navlinks,
    .navphone {
      display: none;
    }
  }

  @media (max-width: 480px) {
    .hero {
      min-height: 680px;
      padding-top: 120px;
    }

    .brand-name {
      font-size: 20px;
    }

    .header-cta {
      padding: 0 16px;
      font-size: 12.5px;
    }
  }
</style>
