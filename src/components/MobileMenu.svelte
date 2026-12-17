<script lang="ts">
  import { locale, setLocale, t } from '../i18n/locale';

  interface Props {
    open: boolean;
    onClose: () => void;
  }

  let { open, onClose }: Props = $props();

  const links = $derived([
    { href: '#hero', index: '01', label: $t.nav.home },
    { href: '#ecosystem', index: '02', label: $t.nav.ecosystem },
    { href: '#projects', index: '03', label: $t.nav.projects },
    { href: '#services', index: '04', label: $t.nav.services },
    { href: '#founder', index: '05', label: $t.nav.founder },
    { href: '#faq', index: '06', label: $t.nav.faq },
    { href: '#contact', index: '07', label: $t.nav.contact },
  ]);
</script>

<div
  id="mobile-navigation-drawer"
  class="mobile-menu"
  class:open
  aria-hidden={!open}
>
  <div class="mobile-menu-inner">
    <nav class="mobile-menu-links" aria-label="Mobile navigation">
      {#each links as item}
        <a
          href={item.href}
          class="mobile-menu-link"
          data-index={item.index}
          tabindex={open ? 0 : -1}
          onclick={onClose}
        >
          {item.label}
        </a>
      {/each}
    </nav>

    <div class="mobile-menu-footer">
      <div class="lang-switch" role="group" aria-label={$t.nav.langLabel}>
        <button
          type="button"
          class="lang-btn"
          class:active={$locale === 'en'}
          aria-pressed={$locale === 'en'}
          tabindex={open ? 0 : -1}
          onclick={() => setLocale('en')}
        >
          EN
        </button>
        <button
          type="button"
          class="lang-btn"
          class:active={$locale === 'id'}
          aria-pressed={$locale === 'id'}
          tabindex={open ? 0 : -1}
          onclick={() => setLocale('id')}
        >
          ID
        </button>
      </div>

      <div class="mobile-menu-footer-links">
        <a href="#projects" tabindex={open ? 0 : -1} onclick={onClose}>
          {$t.nav.projects}
        </a>
        <a href="#contact" tabindex={open ? 0 : -1} onclick={onClose}>
          {$t.nav.contact}
        </a>
      </div>
    </div>
  </div>
</div>
