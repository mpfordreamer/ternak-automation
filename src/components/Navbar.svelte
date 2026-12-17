<script lang="ts">
  import { locale, setLocale, t } from '../i18n/locale';
  import { scrollState } from '../lib/scrollSpy';

  interface Props {
    menuOpen: boolean;
    onToggleMenu: () => void;
    toggleRef?: HTMLButtonElement | null;
  }

  let { menuOpen, onToggleMenu, toggleRef = $bindable(null) }: Props = $props();

  const navItems = $derived([
    { href: '#ecosystem', id: 'ecosystem', label: $t.nav.ecosystem },
    { href: '#projects', id: 'projects', label: $t.nav.projects },
    { href: '#services', id: 'services', label: $t.nav.services },
    { href: '#founder', id: 'founder', label: $t.nav.founder },
    { href: '#faq', id: 'faq', label: $t.nav.faq },
  ]);
</script>

<header>
  <nav class="top-nav" class:scrolled={$scrollState.scrolled} aria-label="Primary navigation">
    <a href="#hero" class="nav-brand">
      Ternak<span>Automation</span>
    </a>

    <ul class="nav-links">
      {#each navItems as item}
        <li>
          <a
            href={item.href}
            class:active={$scrollState.activeSection === item.id}
          >
            {item.label}
          </a>
        </li>
      {/each}
    </ul>

    <div class="nav-actions">
      <div class="lang-switch" role="group" aria-label={$t.nav.langLabel}>
        <button
          type="button"
          class="lang-btn"
          class:active={$locale === 'en'}
          aria-pressed={$locale === 'en'}
          onclick={() => setLocale('en')}
        >
          EN
        </button>
        <button
          type="button"
          class="lang-btn"
          class:active={$locale === 'id'}
          aria-pressed={$locale === 'id'}
          onclick={() => setLocale('id')}
        >
          ID
        </button>
      </div>

      <a href="#contact" class="nav-cta">{$t.nav.cta}</a>

      <button
        type="button"
        class="nav-toggle"
        class:active={menuOpen}
        aria-label={menuOpen ? $t.nav.closeMenu : $t.nav.menuLabel}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation-drawer"
        bind:this={toggleRef}
        onclick={onToggleMenu}
      >
        <span>{$t.nav.menuLabel}</span>
        <span class="nav-toggle-bars" aria-hidden="true">
          <span class="toggle-bar"></span>
          <span class="toggle-bar"></span>
        </span>
      </button>
    </div>
  </nav>
</header>
