<script lang="ts">
  import Navigation from './lib/components/Navigation.svelte';
  import Hero from './lib/components/Hero.svelte';
  import About from './lib/components/About.svelte';
  import Practice from './lib/components/Practice.svelte';
  import BookShowcase from './lib/components/BookShowcase.svelte';
  import Directory from './lib/components/Directory.svelte';
  import ConsultationCta from './lib/components/ConsultationCta.svelte';
  import Footer from './lib/components/Footer.svelte';
</script>

<div class="paper-grain" aria-hidden="true"></div>

<Navigation />

<main>
  <Hero />
  <About />
  <Practice />
  <BookShowcase />
  <Directory />
  <ConsultationCta />
</main>

<Footer />

<style>
  main {
    width: 100%;
    position: relative;
  }
</style>
