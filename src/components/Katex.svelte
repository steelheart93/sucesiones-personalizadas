<script lang="ts">
  import katex from 'katex';

  interface Props {
    tex: string;
    display?: boolean;
    className?: string;
  }

  let { tex, display = false, className = '' }: Props = $props();

  let html = $derived(
    katex.renderToString(tex, {
      displayMode: display,
      throwOnError: false,
      strict: false,
    }),
  );
</script>

{#if display}
  <div class="katex-block {className}">
    {@html html}
  </div>
{:else}
  <span class={className}>{@html html}</span>
{/if}
