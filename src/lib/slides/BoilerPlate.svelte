<script lang="ts">
  import { onDestroy, onMount } from "svelte";
  import { Slide } from "../Slide";
  import gsap from "gsap";

  let { slide }: { slide: Slide } = $props();
  let rootEl: HTMLElement;

  onMount(() => {
    slide.init(
      rootEl,
      // Timeline
      (tl, addIdle) => {},
      // Exit
      () => gsap.timeline(),
    );

    slide.enter();
  });

  onDestroy(() => {
    slide.destroy();
  });
</script>

<div bind:this={rootEl} class="grid size-full place-items-center"></div>
