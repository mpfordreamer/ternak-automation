<script lang="ts">
  import { services } from '../data/services';
  import { locale, t } from '../i18n/locale';
  import { reveal } from '../lib/reveal';
</script>

<section class="section section-center" id="services">
  <div class="reveal" use:reveal>
    <p class="section-tag">{$t.services.tag}</p>
    <h2 class="section-title">
      {$t.services.titlePrefix} <strong>{$t.services.titleEmphasis}</strong>
    </h2>
    <p class="section-body">{$t.services.subtitle}</p>
  </div>

  <div class="services-grid">
    {#each services as item (item.id)}
      {@const copy = $locale === 'id' ? item.idCopy : item.en}
      <article class="service-card reveal" class:featured={item.featured} use:reveal>
        <div>
          <div class="service-tier">{copy.tier}</div>
          <h3 class="service-title">{copy.title}</h3>
          <p class="service-desc">{copy.description}</p>
          <ul class="service-list">
            {#each copy.deliverables as deliverable}
              <li>{deliverable}</li>
            {/each}
          </ul>
        </div>

        <a
          href="#contact"
          class={item.featured ? 'btn-primary' : 'btn-secondary'}
        >
          {$t.services.cta}
        </a>
      </article>
    {/each}
  </div>
</section>
