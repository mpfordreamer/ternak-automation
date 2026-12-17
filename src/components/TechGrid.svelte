<script lang="ts">
  import { techStack } from '../data/techStack';
  import { locale, t } from '../i18n/locale';
  import { reveal } from '../lib/reveal';
</script>

<section class="section section-center" id="tech">
  <div class="reveal" use:reveal>
    <p class="section-tag">{$t.tech.tag}</p>
    <h2 class="section-title">
      {$t.tech.titlePrefix} <strong>{$t.tech.titleEmphasis}</strong>
    </h2>
    <p class="section-body">{$t.tech.subtitle}</p>
  </div>

  <div class="integrations-grid reveal" use:reveal>
    {#each techStack as item}
      <div class="integration-item">
        <div class="integration-code" aria-hidden="true">{item.code}</div>
        <div class="integration-name">{item.name}</div>
        <div class="integration-role">{$locale === 'id' ? item.idRole : item.enRole}</div>
      </div>
    {/each}
  </div>
</section>
