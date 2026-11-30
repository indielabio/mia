<script lang="ts">
  import { site } from '../site';

  let scrolled = $state(false);
  let mobileMenuOpen = $state(false);
  let activeSection = $state('about');

  function handleScroll() {
    scrolled = window.scrollY > 24;

    const offset = 150;
    for (let i = site.navLinks.length - 1; i >= 0; i--) {
      const link = site.navLinks[i];
      const el = document.getElementById(link.id);
      if (el && el.getBoundingClientRect().top <= offset) {
        activeSection = link.id;
        return;
      }
    }
    activeSection = 'about';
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

<header class="site-header" class:scrolled>
  <div class="editorial-container header-inner">
    <a href="#top" class="brand" onclick={closeMobileMenu}>
      <img src="/images/logo.png" alt="Mia Dessesaure Logo" class="brand-logo" />
      <div class="brand-text">
        <span class="brand-name">{site.brand.name}</span>
        <span class="brand-subtitle label-caps">{site.brand.subtitle}</span>
      </div>
    </a>

    <nav class="desktop-nav" aria-label="Primary">
      {#each site.navLinks as link (link.id)}
        <a
          href={link.href}
          class="nav-link"
          class:active={activeSection === link.id}
          aria-current={activeSection === link.id ? 'page' : undefined}
        >
          {link.label}
        </a>
      {/each}
    </nav>

    <div class="header-actions">
      <a href={site.contact.phoneHref} class="phone-link label-caps">
        {site.contact.phoneDisplay}
      </a>
      <a
        href={site.links.booking}
        class="pill-btn pill-btn-clay header-cta"
        target="_blank"
        rel="noopener noreferrer"
      >
        Schedule Consultation
      </a>

      <button
        type="button"
        class="mobile-toggle"
        onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
        aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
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
  <div class="drawer-header">
    <span class="label-caps drawer-eyebrow">Navigation</span>
  </div>
  <nav class="drawer-nav">
    {#each site.navLinks as link (link.id)}
      <a
        href={link.href}
        class="drawer-link"
        class:active={activeSection === link.id}
        onclick={closeMobileMenu}
      >
        {link.label}
      </a>
    {/each}
  </nav>
  <div class="drawer-footer">
    <a href={site.contact.phoneHref} class="drawer-phone label-caps" onclick={closeMobileMenu}>
      Call Studio: {site.contact.phoneDisplay}
    </a>
    <a
      href={site.links.booking}
      class="pill-btn pill-btn-primary drawer-cta"
      target="_blank"
      rel="noopener noreferrer"
      onclick={closeMobileMenu}
    >
      Schedule Consultation
    </a>
  </div>
</aside>

<style>
  .site-header {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 50;
    background-color: rgba(255, 248, 243, 0.9);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(217, 194, 187, 0.28);
    transition:
      box-shadow 0.3s var(--ease-soft),
      background-color 0.3s var(--ease-soft);
  }

  .site-header.scrolled {
    background-color: rgba(255, 248, 243, 0.96);
    box-shadow: 0 1px 10px rgba(29, 27, 24, 0.05);
  }

  .header-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem;
    padding-block: 1.05rem;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex-shrink: 0;
  }

  .brand-logo {
    height: 2.5rem;
    width: auto;
    object-fit: contain;
  }

  .brand-text {
    display: flex;
    flex-direction: column;
  }

  .brand-name {
    font-family: var(--font-serif);
    font-size: 1.375rem;
    font-weight: 500;
    line-height: 1.1;
    letter-spacing: -0.01em;
    color: var(--on-surface);
  }

  .brand-subtitle {
    color: var(--on-surface-variant);
    font-size: 0.65rem;
    letter-spacing: 0.16em;
    margin-top: 0.2rem;
  }

  .desktop-nav {
    display: none;
    align-items: center;
    gap: 1.75rem;
  }

  .nav-link {
    font-size: 0.875rem;
    font-weight: 500;
    letter-spacing: 0.02em;
    color: var(--on-surface-variant);
    padding-block: 0.3rem;
    border-bottom: 1.5px solid transparent;
    transition:
      color 0.25s var(--ease-soft),
      border-color 0.25s var(--ease-soft);
  }

  .nav-link:hover {
    color: var(--on-surface);
  }

  .nav-link.active {
    color: var(--primary);
    border-bottom-color: var(--primary);
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 1.15rem;
    flex-shrink: 0;
  }

  .phone-link {
    display: none;
    color: var(--on-surface-variant);
    letter-spacing: 0.1em;
    padding: 0.4rem 0.5rem;
    transition: color 0.25s var(--ease-soft);
  }

  .phone-link:hover {
    color: var(--primary);
  }

  .header-cta {
    padding: 0.625rem 1.35rem;
    font-size: 0.85rem;
  }

  .mobile-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: var(--radius-pill);
    border: 1px solid rgba(217, 194, 187, 0.55);
    background-color: var(--surface);
  }

  .hamburger {
    position: relative;
    display: block;
    width: 1.1rem;
    height: 1.5px;
    background-color: var(--on-surface);
    transition: background-color 0.25s var(--ease-soft);
  }

  .hamburger::before,
  .hamburger::after {
    content: '';
    position: absolute;
    left: 0;
    width: 1.1rem;
    height: 1.5px;
    background-color: var(--on-surface);
    transition:
      transform 0.25s var(--ease-editorial),
      top 0.25s var(--ease-editorial),
      bottom 0.25s var(--ease-editorial);
  }

  .hamburger::before {
    top: -5px;
  }

  .hamburger::after {
    bottom: -5px;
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
    background-color: rgba(29, 27, 24, 0.28);
    backdrop-filter: blur(4px);
  }

  .mobile-drawer {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: min(21rem, 86vw);
    z-index: 49;
    background-color: var(--surface);
    border-left: 1px solid rgba(217, 194, 187, 0.5);
    padding: 6.25rem 2rem 2.25rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    transform: translateX(100%);
    transition: transform 0.35s var(--ease-editorial);
    box-shadow: var(--shadow-ambient);
  }

  .mobile-drawer.open {
    transform: translateX(0);
  }

  .drawer-eyebrow {
    color: var(--secondary);
  }

  .drawer-nav {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    margin-top: 1.5rem;
    margin-bottom: auto;
  }

  .drawer-link {
    font-family: var(--font-serif);
    font-size: 1.5rem;
    color: var(--on-surface);
    padding-block: 0.75rem;
    border-bottom: 1px solid rgba(217, 194, 187, 0.35);
    transition: color 0.2s var(--ease-soft);
  }

  .drawer-link.active,
  .drawer-link:hover {
    color: var(--primary);
  }

  .drawer-footer {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding-top: 1.5rem;
  }

  .drawer-phone {
    color: var(--on-surface-variant);
    text-align: center;
  }

  .drawer-cta {
    width: 100%;
  }

  @media (max-width: 639px) {
    .header-cta {
      display: none;
    }

    .brand-name {
      font-size: 1.15rem;
    }

    .brand-logo {
      height: 2.15rem;
    }
  }

  @media (min-width: 768px) {
    .phone-link {
      display: inline-flex;
    }
  }

  @media (min-width: 1180px) {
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
