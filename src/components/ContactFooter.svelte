<script lang="ts">
  import { locale, setLocale, t } from '../i18n/locale';
  import { reveal } from '../lib/reveal';

  let showInquiryNote = $state(false);
  let copied = $state(false);

  async function copyInquiryTemplate() {
    const template =
      $locale === 'id'
        ? 'Halo Dewa Mahesta (Ternak Automation), saya ingin berdiskusi mengenai proyek:\n- Jenis sistem (Ekosistem / Agen AI & RAG / Otomasi n8n & Web):\n- Target lini masa:'
        : 'Hi Dewa Mahesta (Ternak Automation), I would like to discuss a project:\n- System scope (Ecosystem / AI & RAG Agent / n8n & Web):\n- Target timeline:';

    showInquiryNote = true;

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(template);
        copied = true;
        setTimeout(() => (copied = false), 3000);
      }
    } catch {
      copied = false;
    }
  }
</script>

<footer class="footer-cta" id="contact">
  <div class="reveal" use:reveal>
    <p class="section-tag">{$t.contact.tag}</p>
    <h2 class="section-title">
      {$t.contact.titleLine1}<br />
      <strong>{$t.contact.titleEmphasis}</strong>
    </h2>
    <p class="section-body" style="margin: 0 auto;">{$t.contact.subtitle}</p>
  </div>

  <div class="footer-ctas">
    <button
      type="button"
      class="btn-primary"
      aria-expanded={showInquiryNote}
      onclick={copyInquiryTemplate}
    >
      {$t.contact.emailCta}
    </button>
    <a href="#projects" class="btn-secondary">{$t.contact.portfolioCta}</a>
  </div>

  {#if showInquiryNote}
    <div
      class="project-card"
      role="status"
      style="max-width: 620px; margin: 28px auto 0; text-align: left;"
    >
      <p style="font-size: 0.86rem; color: var(--ivory-muted);">
        {$t.contact.placeholderNotice}
      </p>
      {#if copied}
        <p style="font-size: 0.78rem; color: var(--silver); margin-top: 8px;">
          {$locale === 'id'
            ? 'Template ringkasan proyek disalin ke clipboard.'
            : 'Project brief template copied to clipboard.'}
        </p>
      {/if}
    </div>
  {/if}

  <div class="footer-bar">
    <div class="footer-brand">{$t.contact.footerBrand}</div>

    <div class="footer-links">
      <a href="#ecosystem">{$t.contact.footerLinks.ecosystem}</a>
      <a href="#projects">{$t.contact.footerLinks.projects}</a>
      <a href="#founder">{$t.contact.footerLinks.founder}</a>
      <a href="#faq">{$t.contact.footerLinks.faq}</a>
      <button
        type="button"
        class="lang-btn"
        onclick={() => setLocale($locale === 'en' ? 'id' : 'en')}
      >
        {$locale === 'en' ? 'Bahasa ID' : 'English EN'}
      </button>
    </div>
  </div>
</footer>
