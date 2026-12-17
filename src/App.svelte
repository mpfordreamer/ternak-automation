<script lang="ts">
  import { onMount } from 'svelte';
  import { locale, syncDocumentLocale } from './i18n/locale';
  import { initScrollSpy } from './lib/scrollSpy';
  import Navbar from './components/Navbar.svelte';
  import MobileMenu from './components/MobileMenu.svelte';
  import SideRails from './components/SideRails.svelte';
  import Hero from './components/Hero.svelte';
  import StackTicker from './components/StackTicker.svelte';
  import EcosystemShowcase from './components/EcosystemShowcase.svelte';
  import PortfolioSection from './components/PortfolioSection.svelte';
  import ServicesSection from './components/ServicesSection.svelte';
  import FounderSection from './components/FounderSection.svelte';
  import TechGrid from './components/TechGrid.svelte';
  import FaqSection from './components/FaqSection.svelte';
  import ContactFooter from './components/ContactFooter.svelte';

  let menuOpen = $state(false);
  let menuToggleRef: HTMLButtonElement | null = $state(null);

  function closeMenu() {
    if (!menuOpen) return;
    menuOpen = false;
    document.body.classList.remove('menu-open');
    menuToggleRef?.focus();
  }

  function toggleMenu() {
    menuOpen = !menuOpen;
    document.body.classList.toggle('menu-open', menuOpen);
  }

  onMount(() => {
    syncDocumentLocale($locale);
    const cleanupScrollSpy = initScrollSpy();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        closeMenu();
      }
    };

    const onResize = () => {
      if (window.innerWidth > 1024 && menuOpen) {
        closeMenu();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      cleanupScrollSpy();
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      document.body.classList.remove('menu-open');
    };
  });
</script>

<svg class="grain" width="100%" height="100%" aria-hidden="true">
  <filter id="luminary-grain">
    <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="4" stitchTiles="stitch" />
    <feColorMatrix type="saturate" values="0" />
  </filter>
  <rect width="100%" height="100%" filter="url(#luminary-grain)" />
</svg>
<div class="atmosphere" aria-hidden="true"></div>

<Navbar
  {menuOpen}
  onToggleMenu={toggleMenu}
  bind:toggleRef={menuToggleRef}
/>

<MobileMenu open={menuOpen} onClose={closeMenu} />

<SideRails />

<main class="main" id="top">
  <Hero />
  <StackTicker />
  <EcosystemShowcase />
  <div class="silk-divider" aria-hidden="true"></div>
  <PortfolioSection />
  <div class="silk-divider" aria-hidden="true"></div>
  <ServicesSection />
  <div class="silk-divider" aria-hidden="true"></div>
  <FounderSection />
  <div class="silk-divider" aria-hidden="true"></div>
  <TechGrid />
  <div class="silk-divider" aria-hidden="true"></div>
  <FaqSection />
  <ContactFooter />
</main>
