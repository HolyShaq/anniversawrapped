<script lang="ts">
  import { onDestroy, onMount } from "svelte";
  import { Slide } from "../Slide";
  import gsap from "gsap";
  import aVector from "../svgs/a.svg";
  import sVector from "../svgs/s.svg";
  import fVector from "../svgs/f.svg";

  let { slide }: { slide: Slide } = $props();
  let rootEl: HTMLElement;

  onMount(() => {
    slide.init(
      rootEl,
      // Timeline
      (tl, addIdle) => {
        tl.to(rootEl, { background: "#f4afb4ff", duration: 0.5 });

        const caption = document.querySelectorAll(".caption");
        tl.from(caption, {
          opacity: 0,
          x: gsap.utils.wrap([-100, 100]),
          stagger: 0.5,
        });

        const letters = document.querySelectorAll(".letter");
        tl.from(letters, {
          opacity: 0,
          scale: 2,
          stagger: 0.1,
        });

        tl.to(
          ".container",
          {
            y: -80,
          },
          "<",
        );

        tl.to(
          ".asf",
          {
            y: -30,
          },
          "<",
        ).addPause();

        tl.to(".asf", { scale: 65, duration: 1, ease: "expo.in" });
      },
      // Exit
      () => gsap.timeline(),
    );

    slide.enter();
  });

  onDestroy(() => {
    slide.destroy();
  });
</script>

<div bind:this={rootEl} class="grid size-full place-items-center">
  <div class="container flex flex-col gap-10">
    <h1
      class="caption text-center font-bold text-3xl font-sans uppercase text-ink-black tracking-[.5rem]"
    >
      But atleast
    </h1>

    <h1
      class="caption text-center font-bold text-3xl font-sans uppercase text-ink-black tracking-[.5rem]"
    >
      we look
    </h1>

    <h1
      class="caption text-center font-bold text-3xl font-sans uppercase text-ink-black tracking-[.5rem]"
    >
      hot
    </h1>

    <div class="asf flex">
      <img class="letter size-32" src={aVector} alt="" />
      <img class="letter size-32" src={sVector} alt="" />
      <img class="letter size-32" src={fVector} alt="" />
    </div>
  </div>
</div>
