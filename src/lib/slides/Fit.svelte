<script lang="ts">
  import { onDestroy, onMount } from "svelte";
  import { Slide } from "../Slide";
  import gsap from "gsap";
  import fitA from "../assets/fit_1.jpg";
  import fitB from "../assets/fit_2.jpg";
  import fitC from "../assets/fit_3.jpg";
  import fitD from "../assets/fit_4.jpg";
  import fitE from "../assets/fit_5.jpg";
  import fitF from "../assets/fit_6.jpg";

  let { slide }: { slide: Slide } = $props();
  let rootEl: HTMLElement;

  onMount(() => {
    slide.init(
      rootEl,
      // Timeline
      (tl, addIdle) => {
        tl.set(rootEl, { background: "#5A2A27" });
        tl.from(".title", { opacity: 0, y: 10 })
          .addPause()
          .from(".fit", {
            opacity: 0,
            y: 10,
            stagger: 0.2,
          })
          .addPause();

        tl.from(".my-title", { opacity: 0, y: 10 })
          .to(".title, .fit", { opacity: 0, y: 10 }, "<")
      },
    );

    slide.enter();
  });

  onDestroy(() => {
    slide.destroy();
  });
</script>

<div bind:this={rootEl} class="relative grid size-full place-items-center">
  <div class="flex flex-col items-center gap-8">
    <h1
      class="title text-center font-extrabold text-3xl font-sans uppercase text-cherry-blossom tracking-[.5rem]"
    >
      YOUR HOT FITS
    </h1>

    <div class="grid grid-cols-2 gap-4 w-fit">
      <img
        class="fit w-40 border-2 rounded-xl border-cherry-blossom"
        src={fitA}
        alt=""
      />
      <img
        class="fit w-40 border-2 rounded-xl border-cherry-blossom"
        src={fitB}
        alt=""
      />
      <img
        class="fit w-40 border-2 rounded-xl border-cherry-blossom aspect-square object-cover"
        src={fitC}
        alt=""
      />
      <img
        class="fit w-40 border-2 rounded-xl border-cherry-blossom"
        src={fitD}
        alt=""
      />
      <img
        class="fit w-40 border-2 rounded-xl border-cherry-blossom"
        src={fitE}
        alt=""
      />
      <img
        class="fit w-40 border-2 rounded-xl border-cherry-blossom"
        src={fitF}
        alt=""
      />
    </div>
  </div>

  <div class="absolute top-33 flex flex-col items-center gap-40">
    <h1
      class="my-title text-center font-extrabold text-3xl font-sans uppercase text-cherry-blossom tracking-[.5rem]"
    >
      MY HOT FITS
    </h1>
  </div>
</div>
