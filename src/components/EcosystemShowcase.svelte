<script lang="ts">
  import { t } from '../i18n/locale';
  import { reveal } from '../lib/reveal';
</script>

<section class="section" id="ecosystem">
  <div class="section-center reveal" use:reveal>
    <p class="section-tag">{$t.ecosystem.tag}</p>
    <h2 class="section-title">
      {$t.ecosystem.titlePrefix} <strong>{$t.ecosystem.titleEmphasis}</strong>
    </h2>
    <p class="section-body">{$t.ecosystem.subtitle}</p>
  </div>

  {#each $t.ecosystem.items as item, idx}
    <article class="feature reveal" class:reverse={idx % 2 === 1} use:reveal>
      <div class="feature-visual">
        <div class="feature-visual-top">
          <span class="feature-visual-label">{item.diagramTitle}</span>
          <span class="feature-visual-badge">{item.diagramStatus}</span>
        </div>

        <div class="feature-visual-diagram">
          {#each item.nodes as node}
            <div class="diagram-node">
              <strong>{node.label}</strong>
              <span>{node.meta}</span>
            </div>
          {/each}
        </div>

        <p class="feature-visual-note">{item.diagramNote}</p>
      </div>

      <div class="feature-content">
        <div class="feature-number">{item.number}</div>
        <p class="section-tag">{item.partner}</p>
        <h3 class="section-title">
          {item.titlePrefix} <strong>{item.titleEmphasis}</strong>
        </h3>
        <p class="section-body">{item.summary}</p>

        <div class="feature-meta-row">
          {#each item.chips as chip}
            <span class="meta-chip">{chip}</span>
          {/each}
        </div>

        {#if item.linkUrl && item.linkLabel}
          <div class="feature-link">
            <a
              href={item.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="btn-secondary"
            >
              {item.linkLabel}
            </a>
          </div>
        {/if}
      </div>
    </article>
  {/each}
</section>
