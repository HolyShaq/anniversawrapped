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
      (tl, addIdle) => {
        tl
          //
          .from(".thats-it", { opacity: 0, y: "110%", duration: 1 })
          .addPause()
          .to(".thats-it", { opacity: 0, y: "-110%", duration: 1 })
          .from(".hope-you", { opacity: 0, y: "110%", duration: 1 }, "<");
      },
    );

    slide.enter();
  });

  onDestroy(() => {
    slide.destroy();
  });
</script>

<div bind:this={rootEl} class="relative grid size-full place-items-center">
  <h1
    class="thats-it text-center font-bold text-3xl font-sans uppercase text-ink-black tracking-wide text-nowrap"
  >
    That's it<br />
    for this year!
  </h1>

  <h1
    class="absolute hope-you text-center font-bold text-3xl font-sans uppercase text-ink-black tracking-wide text-nowrap"
  >
    Hope you still<br />
    like me next year...
  </h1>
</div>
