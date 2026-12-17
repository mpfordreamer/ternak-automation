<script lang="ts">
  import { projects, type ProjectCategory } from '../data/projects';
  import { locale, t } from '../i18n/locale';
  import { reveal } from '../lib/reveal';

  type FilterValue = 'all' | ProjectCategory;

  let activeFilter: FilterValue = $state('all');

  const filteredProjects = $derived(
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.category === activeFilter)
  );
</script>

<section class="section section-center" id="projects">
  <div class="reveal" use:reveal>
    <p class="section-tag">{$t.portfolio.tag}</p>
    <h2 class="section-title">
      {$t.portfolio.titlePrefix} <strong>{$t.portfolio.titleEmphasis}</strong>
    </h2>
    <p class="section-body">{$t.portfolio.subtitle}</p>
  </div>

  <div class="portfolio-controls" role="tablist" aria-label={$t.portfolio.tag}>
    <button
      type="button"
      role="tab"
      class="filter-tab"
      class:active={activeFilter === 'all'}
      aria-selected={activeFilter === 'all'}
      onclick={() => (activeFilter = 'all')}
    >
      {$t.portfolio.filters.all}
    </button>
    <button
      type="button"
      role="tab"
      class="filter-tab"
      class:active={activeFilter === 'ai'}
      aria-selected={activeFilter === 'ai'}
      onclick={() => (activeFilter = 'ai')}
    >
      {$t.portfolio.filters.ai}
    </button>
    <button
      type="button"
      role="tab"
      class="filter-tab"
      class:active={activeFilter === 'web'}
      aria-selected={activeFilter === 'web'}
      onclick={() => (activeFilter = 'web')}
    >
      {$t.portfolio.filters.web}
    </button>
  </div>

  {#if filteredProjects.length === 0}
    <div class="portfolio-empty" role="status">
      <p>{$t.portfolio.emptyState}</p>
      <button
        type="button"
        class="btn-secondary"
        onclick={() => (activeFilter = 'all')}
      >
        {$t.portfolio.resetFilter}
      </button>
    </div>
  {:else}
    <div class="portfolio-grid" role="tabpanel">
      {#each filteredProjects as project (project.id)}
        {@const copy = $locale === 'id' ? project.idCopy : project.en}
        <article class="project-card">
          <div>
            <div class="project-card-head">
              <span class="project-category">{copy.categoryLabel}</span>
              <span class="project-date">{project.date}</span>
            </div>
            <h3 class="project-title">{copy.title}</h3>
            <p class="project-desc">{copy.description}</p>
          </div>

          <div class="project-footer">
            <div class="project-tags">
              {#each project.tags as tag}
                <span class="project-tag">{tag}</span>
              {/each}
            </div>

            {#if project.url}
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                class="project-external-link"
              >
                {$t.portfolio.visitSite}
              </a>
            {/if}
          </div>
        </article>
      {/each}
    </div>
  {/if}
</section>
