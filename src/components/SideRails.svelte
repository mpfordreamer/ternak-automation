<script lang="ts">
  import { t } from '../i18n/locale';
  import { scrollState } from '../lib/scrollSpy';

  const dots = [0, 1, 2, 3, 4, 5, 6, 7];
</script>

<aside class="side-panel left" aria-hidden="true">
  <span class="side-label">{$t.rails.scrollLabel}</span>
  <div class="side-track">
    <div class="side-track-fill" style={`height: ${$scrollState.pct}%`}></div>
  </div>
  {#each dots as idx}
    <div class="side-dot" class:active={$scrollState.activeIndex === idx}></div>
  {/each}
  <div class="side-readout">{String($scrollState.pct).padStart(2, '0')}</div>
</aside>

<aside class="side-panel right" aria-hidden="true">
  <span class="side-label">{$t.rails.statusLabel}</span>
  <div class="side-track">
    <div class="side-track-fill" style={`height: ${$scrollState.pct}%`}></div>
  </div>
  {#each dots as idx}
    <div class="side-dot" class:active={$scrollState.activeIndex === idx}></div>
  {/each}
  <div class="side-readout">{$t.rails.statusCode}</div>
</aside>
