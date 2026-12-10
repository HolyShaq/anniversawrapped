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
          .from(".anyways", { opacity: 0, scaleX: 0, duration: 0.4 })
          .to(".anyways", { opacity: 0, scale: 0.8, duration: 0.2, delay: 0.5 })

          .from(".this-is", { opacity: 0, y: "110%", duration: 1 }, "<")
          .from(".in-five", { opacity: 0, y: "110%", duration: 1 })
          .to(".container", { yPercent: "-=17", duration: 0.8 }, "<")

          .from(".smile", { opacity: 0, y: "110%", duration: 1 })
          .to(".container", { yPercent: "-=17", duration: 0.8 }, "<");
      },
      // Exit
      () =>
        gsap
          .timeline()
          .to(".this-is, .in-five, .smile", { opacity: 0, y: "110%", duration: 0.2 }),
    );

    slide.enter();
  });

  onDestroy(() => {
    slide.destroy();
  });
</script>

<div bind:this={rootEl} class="grid size-full place-items-center">
  <div class="relative">
    <h1
      class="anyways absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center font-extrabold text-5xl font-sans uppercase text-ink-black tracking-[.5rem]"
    >
      ANYWAYS!
    </h1>

    <div class="container flex flex-col gap-20 translate-y-[33%]">
      <h1
        class="this-is text-center font-bold text-3xl font-sans uppercase text-ink-black tracking-[.5rem]"
      >
        This is a<br />
        <span class="text-espresso font-extraboldbold">year</span>
        of our love
      </h1>

      <h1
        class="in-five text-center font-bold text-3xl font-sans uppercase text-ink-black tracking-[.5rem]"
      >
        in <span class="text-espresso font-extraboldbold">five</span><br
        />minutes!
      </h1>

      <h1
        class="smile text-center font-bold text-3xl font-sans uppercase text-ink-black tracking-[.5rem]"
      >
        :)
      </h1>
    </div>
  </div>
</div>
