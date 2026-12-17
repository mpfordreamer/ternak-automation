<script lang="ts">
  import { t } from '../i18n/locale';

  let paused = $state(false);

  const items = [
    'USADA AI',
    'SIMANIS',
    'Alter AI Market',
    'Laravel & Filament v3',
    'n8n Workflows',
    'WhatsApp Automation',
    'RAG Agents',
    'Optuna ML',
    'Streamlit BI',
    'MySQL',
  ];
</script>

<section class="logo-ticker" aria-label={$t.ticker.label}>
  <div class="logo-ticker-header">
    <p class="logo-ticker-label">{$t.ticker.label}</p>
    <button
      type="button"
      class="ticker-pause-btn"
      aria-pressed={paused}
      onclick={() => (paused = !paused)}
    >
      {paused ? $t.ticker.resume : $t.ticker.pause}
    </button>
  </div>

  <div class="ticker-track" class:paused>
    {#each items as item}
      <span class="ticker-item">{item}</span>
      <span class="ticker-dot" aria-hidden="true"></span>
    {/each}
    {#each items as item}
      <span class="ticker-item" aria-hidden="true">{item}</span>
      <span class="ticker-dot" aria-hidden="true"></span>
    {/each}
  </div>
</section>
