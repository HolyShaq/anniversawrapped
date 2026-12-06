<script>
  import { onMount, onDestroy } from 'svelte';

  let isMobile = $state(true);

  function updateViewportCheck() {
    isMobile = window.innerWidth <= 600;
  }

  onMount(() => {
    updateViewportCheck();
    window.addEventListener('resize', updateViewportCheck);
  });

  onDestroy(() => {
    window.removeEventListener('resize', updateViewportCheck);
  });
</script>

{#if isMobile}
  <div
    role="button"
    tabindex="0"
    class="relative h-dvh w-full select-none overflow-hidden"
    style="background-color: #121212; -webkit-tap-highlight-color: transparent;"
  >
    <!-- {#key currentSlide.id} -->
    <!--   <div bind:this={slideEl} class="h-full w-full"> -->
    <!--     <ActiveSlideComponent /> -->
    <!--   </div> -->
    <!-- {/key} -->
  </div>
{:else}
  <div class="flex h-dvh w-full flex-col items-center justify-center bg-neutral-950 px-6 text-center text-white">
    <h1 class="text-xl font-bold">You're not supposed to be here...</h1>
    <p class="mt-2 max-w-xs text-sm text-neutral-400">
      Open this on your mobile phone pls!
    </p>
  </div>
{/if}
