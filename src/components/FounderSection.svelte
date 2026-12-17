<script lang="ts">
  import { t } from '../i18n/locale';
  import { reveal } from '../lib/reveal';
</script>

<section class="section" id="founder">
  <div class="section-center reveal" use:reveal style="margin-bottom: 48px;">
    <p class="section-tag">{$t.founder.tag}</p>
    <h2 class="section-title">
      {$t.founder.titlePrefix} <strong>{$t.founder.titleEmphasis}</strong>
    </h2>
  </div>

  <div class="founder-grid reveal" use:reveal>
    <div class="founder-portrait-frame">
      <div class="founder-initials" aria-hidden="true">DM</div>
      <p class="founder-placeholder-label">{$t.founder.photoPlaceholder}</p>
    </div>

    <div>
      <p class="founder-role">{$t.founder.role}</p>
      <h3 class="founder-name">{$t.founder.name}</h3>
      <p class="founder-fullname">{$t.founder.fullName}</p>
      <p class="founder-bio">{$t.founder.bio}</p>

      <div class="founder-highlights">
        {#each $t.founder.highlights as item}
          <div class="founder-highlight-item">
            <div class="founder-highlight-label">{item.label}</div>
            <div class="founder-highlight-value">{item.value}</div>
          </div>
        {/each}
      </div>

      <p class="section-body" style="font-size: 0.82rem; margin-bottom: 20px;">
        {$t.founder.contactNote}
      </p>

      <div class="founder-links">
        <a href="#contact" class="btn-secondary">{$t.founder.primaryLinkLabel}</a>
      </div>
    </div>
  </div>
</section>
