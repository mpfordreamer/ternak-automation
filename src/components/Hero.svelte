<script lang="ts">
  import { t } from '../i18n/locale';
  import { heroSpotlight } from '../lib/heroSpotlight';
</script>

<section class="hero" id="hero">
  <div class="hero-grid" use:heroSpotlight aria-hidden="true"></div>
  <p class="hero-kicker">{$t.hero.kicker}</p>
  <h1>
    {$t.hero.titlePrefix}<br />
    <em>{$t.hero.titleEmphasis}</em>
  </h1>
  <p class="hero-sub">{$t.hero.subtitle}</p>

  <div class="hero-ctas">
    <a href="#contact" class="btn-primary">{$t.hero.primaryCta}</a>
    <a href="#projects" class="btn-secondary">{$t.hero.secondaryCta}</a>
  </div>

  <div class="hero-pillars">
    {#each $t.hero.pillars as pillar}
      <div class="pillar-item">
        <div class="pillar-index">{pillar.index}</div>
        <div class="pillar-title">{pillar.title}</div>
        <div class="pillar-desc">{pillar.desc}</div>
      </div>
    {/each}
  </div>
</section>
