<script lang="ts">
  import { onDestroy, onMount } from "svelte";
  import { Slide } from "../Slide";
  import gsap from "gsap";
  import { SplitText } from "gsap/SplitText";

  let { slide }: { slide: Slide } = $props();
  let rootEl: HTMLElement;

  onMount(() => {
    slide.init(
      rootEl,
      // Timeline
      (tl, addIdle) => {
        tl.from(".this-is", { opacity: 0, y: "110%", duration: 1 }, 0)
          .from(".your", { opacity: 0, y: "110%", duration: 1 })
          .from(".title-1", { opacity: 0, y: "110%", duration: 1 });

        Array.from({ length: 3 }).forEach((_, i) => {
          tl.to(".container", { yPercent: "-=16", duration: 0.8 }, i * 1);
        });

        tl.to(".title-1", { scale: 1.25, repeat: 1, yoyo: true }, ">-1")
          .to(".container", { yPercent: "-=16", duration: 0.8 }, "<")
          .to(".this-is, .your", { opacity: 0, duration: 0.4 }, ">")
          .addPause()

          .from(".title-1-strike", { scaleX: 0 })
          .from(".title-2", { opacity: 0, y: "110%", duration: 1 }, "<")
          .addPause()

          .from(".title-2-strike", { scaleX: 0 })
          .from(".title-3", { opacity: 0, y: "110%", duration: 1 }, "<")
          .from(".subtitle", { opacity: 0, duration: 1, delay: 1 }, "<")
          .addPause();
      }
    );

    slide.enter();
  });

  onDestroy(() => {
    slide.destroy();
  });
</script>

<div bind:this={rootEl} class="grid size-full place-items-center">
  <div class="container flex flex-col gap-12 items-center translate-y-[48%]">
    <h1
      class="this-is text-center font-extrabold text-3xl font-sans uppercase text-white tracking-[.5rem]"
    >
      This is
    </h1>

    <h1
      class="your text-center font-extrabold text-3xl font-sans uppercase text-white tracking-[.5rem]"
    >
      YOUR
    </h1>

    <div class="relative w-fit">
      <div
        class="title-1-strike absolute w-full top-1/2 -translate-y-1/2 z-10 h-1 bg-white"
      ></div>
      <h1
        class="title-1 text-center font-extrabold text-3xl font-sans uppercase text-espresso tracking-[.5rem]"
      >
        Love Letter!
      </h1>
    </div>

    <div class="relative w-fit">
      <div
        class="title-2-strike absolute w-full top-1/2 -translate-y-5 h-1 bg-white z-10"
      ></div>
      <div
        class="title-2-strike absolute w-full top-1/2 translate-y-5 h-1 bg-white z-10"
      ></div>
      <h1
        class="title-2 text-center font-extrabold text-3xl font-sans uppercase text-espresso tracking-[.5rem]"
      >
        ANNIVERSA<br/>WRAPPED
      </h1>
    </div>

    <div class="relative w-fit">
      <h1
        class="title-3 text-center font-extrabold text-3xl font-sans uppercase text-espresso tracking-[.5rem]"
      >
        Romance Rewind?
      </h1>
    </div>

    <p class="subtitle font-sans italic text-xl text-white text-nowrap">
      Title is pending...
    </p>
  </div>
</div>
