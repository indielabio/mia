<script lang="ts">
  import { site } from '../site';

  let scrolled = $state(false);
  let scrollProgress = $state(0);
  let mobileMenuOpen = $state(false);
  let activeSection = $state('about');

  function handleScroll() {
    const y = window.scrollY;
    scrolled = y > 24;

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;

    const offset = 180;
    for (let i = site.navLinks.length - 1; i >= 0; i--) {
      const link = site.navLinks[i];
      const el = document.getElementById(link.id);
      if (el && el.getBoundingClientRect().top <= offset) {
        activeSection = link.id;
        return;
      }
    }
    activeSection = '';
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && mobileMenuOpen) {
      mobileMenuOpen = false;
    }
  }

  function closeMobileMenu() {
    mobileMenuOpen = false;
  }
</script>

<svelte:window onscroll={handleScroll} onkeydown={handleKeydown} />

<div class="progress-rail" aria-hidden="true">
  <div class="progress-bar" style="width: {scrollProgress}%"></div>
</div>

<header class="site-header" class:scrolled>
  <div class="atelier-wrap header-inner">
    <a href="#top" class="brand" onclick={closeMobileMenu}>
      <img src="/images/logo.png" alt="Mia Dessesaure Logo" class="brand-logo" />
      <div class="brand-lockup">
        <span class="brand-name font-serif">{site.brand.name}</span>
        <span class="brand-sub micro-label">{site.brand.subtitle}</span>
      </div>
    </a>

    <nav class="desktop-nav" aria-label="Primary">
      {#each site.navLinks as link (link.id)}
        <a
          href={link.href}
          class="nav-link micro-label"
          class:active={activeSection === link.id}
          aria-current={activeSection === link.id ? 'page' : undefined}
        >
          {link.label}
        </a>
      {/each}
    </nav>

    <div class="header-actions">
      <a href={site.contact.phoneHref} class="phone-link micro-label">
        {site.contact.phoneDisplay}
      </a>
      <a
        href={site.links.booking}
        class="atelier-btn atelier-btn-ghost header-cta"
        target="_blank"
        rel="noopener noreferrer"
      >
        Book Consultation
      </a>

      <button
        type="button"
        class="mobile-toggle"
        onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
        aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={mobileMenuOpen}
      >
        <span class="hamburger" class:open={mobileMenuOpen}></span>
      </button>
    </div>
  </div>
</header>

{#if mobileMenuOpen}
  <button
    type="button"
    class="drawer-backdrop"
    aria-label="Close navigation menu"
    onclick={closeMobileMenu}
  ></button>
{/if}

<aside class="mobile-drawer" class:open={mobileMenuOpen} aria-label="Mobile navigation">
  <div class="drawer-top">
    <span class="micro-label drawer-eyebrow">Index</span>
  </div>

  <nav class="drawer-nav">
    {#each site.navLinks as link, i (link.id)}
      <a
        href={link.href}
        class="drawer-link"
        class:active={activeSection === link.id}
        onclick={closeMobileMenu}
      >
        <span class="drawer-num micro-label">0{i + 1}</span>
        <span class="drawer-label font-serif">{link.label}</span>
      </a>
    {/each}
  </nav>

  <div class="drawer-footer">
    <a href={site.contact.phoneHref} class="drawer-phone micro-label" onclick={closeMobileMenu}>
      {site.contact.phoneDisplay}
    </a>
    <a
      href={site.links.booking}
      class="atelier-btn atelier-btn-ink drawer-cta"
      target="_blank"
      rel="noopener noreferrer"
      onclick={closeMobileMenu}
    >
      Book Consultation
    </a>
  </div>
</aside>

<style>
  .progress-rail {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    z-index: 60;
    pointer-events: none;
  }

  .progress-bar {
    height: 100%;
    background-color: var(--terracotta);
    transition: width 0.1s linear;
  }

  .site-header {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 50;
    background-color: rgba(247, 243, 236, 0.86);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border-bottom: 1px solid var(--hairline);
    transition: background-color 0.35s var(--ease-soft);
  }

  .site-header.scrolled {
    background-color: rgba(247, 243, 236, 0.95);
  }

  .header-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem;
    height: var(--header-height);
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    flex-shrink: 0;
  }

  .brand-logo {
    height: 2.35rem;
    width: auto;
    object-fit: contain;
  }

  .brand-lockup {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
  }

  .brand-name {
    font-size: 1.4rem;
    font-weight: 500;
    line-height: 1;
    letter-spacing: -0.01em;
    color: var(--ink);
  }

  .brand-sub {
    font-size: 0.6rem;
    color: var(--ink-muted);
    letter-spacing: 0.22em;
  }

  .desktop-nav {
    display: none;
    align-items: center;
    gap: 2.25rem;
  }

  .nav-link {
    position: relative;
    color: var(--ink-soft);
    padding-block: 0.4rem;
    transition: color 0.3s var(--ease-soft);
  }

  .nav-link::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    width: 0;
    height: 1px;
    background-color: var(--terracotta);
    transition: width 0.4s var(--ease-atelier);
  }

  .nav-link:hover,
  .nav-link.active {
    color: var(--ink);
  }

  .nav-link.active::after,
  .nav-link:hover::after {
    width: 100%;
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    flex-shrink: 0;
  }

  .phone-link {
    display: none;
    color: var(--ink-soft);
    letter-spacing: 0.14em;
    transition: color 0.25s var(--ease-soft);
  }

  .phone-link:hover {
    color: var(--terracotta);
  }

  .header-cta {
    padding: 0.65rem 1.35rem;
    font-size: 0.7rem;
  }

  .mobile-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.6rem;
    height: 2.6rem;
    border: 1px solid var(--hairline-strong);
    border-radius: 9999px;
  }

  .hamburger {
    position: relative;
    display: block;
    width: 1.05rem;
    height: 1px;
    background-color: var(--ink);
    transition: background-color 0.25s var(--ease-soft);
  }

  .hamburger::before,
  .hamburger::after {
    content: '';
    position: absolute;
    left: 0;
    width: 1.05rem;
    height: 1px;
    background-color: var(--ink);
    transition:
      transform 0.3s var(--ease-atelier),
      top 0.3s var(--ease-atelier),
      bottom 0.3s var(--ease-atelier);
  }

  .hamburger::before {
    top: -4.5px;
  }

  .hamburger::after {
    bottom: -4.5px;
  }

  .hamburger.open {
    background-color: transparent;
  }

  .hamburger.open::before {
    top: 0;
    transform: rotate(45deg);
  }

  .hamburger.open::after {
    bottom: 0;
    transform: rotate(-45deg);
  }

  .drawer-backdrop {
    position: fixed;
    inset: 0;
    z-index: 48;
    background-color: rgba(26, 23, 20, 0.36);
    backdrop-filter: blur(4px);
  }

  .mobile-drawer {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: min(23rem, 88vw);
    z-index: 49;
    background-color: var(--paper);
    border-left: 1px solid var(--hairline);
    padding: 6.5rem 2.25rem 2.5rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    transform: translateX(100%);
    transition: transform 0.45s var(--ease-atelier);
  }

  .mobile-drawer.open {
    transform: translateX(0);
  }

  .drawer-eyebrow {
    color: var(--sage);
  }

  .drawer-nav {
    display: flex;
    flex-direction: column;
    margin-top: 1.5rem;
    margin-bottom: auto;
    border-top: 1px solid var(--hairline);
  }

  .drawer-link {
    display: flex;
    align-items: baseline;
    gap: 1.25rem;
    padding-block: 1rem;
    border-bottom: 1px solid var(--hairline);
    transition: color 0.25s var(--ease-soft);
  }

  .drawer-num {
    color: var(--sage);
  }

  .drawer-label {
    font-size: 1.85rem;
    font-weight: 400;
    line-height: 1.1;
  }

  .drawer-link.active .drawer-label,
  .drawer-link:hover .drawer-label {
    color: var(--terracotta);
    font-style: italic;
  }

  .drawer-footer {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding-top: 1.5rem;
  }

  .drawer-phone {
    text-align: center;
    color: var(--ink-soft);
  }

  .drawer-cta {
    width: 100%;
  }

  @media (max-width: 639px) {
    .header-cta {
      display: none;
    }

    .brand-name {
      font-size: 1.2rem;
    }

    .brand-logo {
      height: 2rem;
    }
  }

  @media (min-width: 768px) {
    .phone-link {
      display: inline-flex;
    }
  }

  @media (min-width: 1120px) {
    .desktop-nav {
      display: flex;
    }

    .mobile-toggle,
    .mobile-drawer,
    .drawer-backdrop {
      display: none;
    }
  }
</style>
