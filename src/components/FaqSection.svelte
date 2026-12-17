<script lang="ts">
  import { faqs } from '../data/faq';
  import { locale, t } from '../i18n/locale';
  import { reveal } from '../lib/reveal';

  let openIds = $state<string[]>(['scope']);

  const allExpanded = $derived(openIds.length === faqs.length);

  function toggleItem(id: string) {
    if (openIds.includes(id)) {
      openIds = openIds.filter((item) => item !== id);
    } else {
      openIds = [...openIds, id];
    }
  }

  function toggleAll() {
    openIds = allExpanded ? [] : faqs.map((item) => item.id);
  }
</script>

<section class="section section-center" id="faq">
  <div class="reveal" use:reveal>
    <p class="section-tag">{$t.faq.tag}</p>
    <h2 class="section-title">
      {$t.faq.titlePrefix} <strong>{$t.faq.titleEmphasis}</strong>
    </h2>
  </div>

  <div class="faq-list reveal" use:reveal>
    <div class="faq-controls">
      <button type="button" class="faq-toggle-all" onclick={toggleAll}>
        {allExpanded ? $t.faq.collapseAll : $t.faq.expandAll}
      </button>
    </div>

    {#each faqs as item (item.id)}
      {@const copy = $locale === 'id' ? item.idCopy : item.en}
      {@const isOpen = openIds.includes(item.id)}
      <div class="faq-item" class:open={isOpen}>
        <button
          type="button"
          class="faq-question"
          aria-expanded={isOpen}
          aria-controls={`faq-panel-${item.id}`}
          onclick={() => toggleItem(item.id)}
        >
          <span>{copy.question}</span>
          <span class="faq-icon" aria-hidden="true"></span>
        </button>

        <div id={`faq-panel-${item.id}`} class="faq-answer" role="region">
          <div class="faq-answer-inner">{copy.answer}</div>
        </div>
      </div>
    {/each}
  </div>
</section>
