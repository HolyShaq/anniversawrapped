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
        const ellipsis = document.querySelector(".ellipsis");
        const delays = [0.45, 0.25, 0.12, 0.05, 0.05];
        const amount = [2, 3, 5, 8, 6];

        if (ellipsis) {
          ellipsis.textContent = "";
          let elapsed = 0;

          delays.forEach((stepDelay, idx) => {
            Array.from({ length: amount[idx] }).forEach((_, i) => {
              tl.call(
                () => {
                  ellipsis.textContent += ".";
                },
                [],
                `<${stepDelay}`,
              );
            });
          });
        }

        tl.to(
          ".but, .ellipsis",
          { x: "-600px", duration: 3, ease: "expo.in" },
          "0",
        )
          .from(".downs", { x: "590px", duration: 3, ease: "expo.in" }, "<")
          .addPause();

        tl.from(".we-had-arguments, .count", { opacity: 0, y: "110%", duration: 1 })
          .to(
            ".but, .ellipsis, .downs",
            {
              opacity: 0,
              y: "110%",
              duration: 1,
            },
            "<+.01",
          )
          .addPause()

          .to(".we-had, .count, .argument", {
            opacity: 0,
            y: "10",
            duration: 0.5,
          })
          .from(
            ".and-went, .episode-count, .episode",
            {
              opacity: 0,
              y: "10",
              duration: 1,
            },
            "<",
          );
      },
      // Exit
      () =>
        gsap
          .timeline()
          .to(".and-went, .episode, .episode-count", { opacity: 0, duration: 3 }),
    );

    slide.enter();
  });

  onDestroy(() => {
    slide.destroy();
  });
</script>

<div bind:this={rootEl} class="relative grid size-full place-items-center">
  <h1
    class="but text-center font-bold text-5xl font-sans uppercase text-steel-blue tracking-normal"
  >
    BUT.
  </h1>
  <div class="absolute left-[252px]">
    <p
      class="ellipsis say-cheese text-left font-bold text-5xl font-sans uppercase text-steel-blue tracking-normal"
    ></p>
  </div>

  <h1
    class="absolute downs translate-y-[7px] text-center font-bold text-3xl font-sans uppercase text-steel-blue tracking-wide"
  >
    We also had our<br />
    <span class="text-espresso tracking-normal font-extraboldbold text-5xl">
      downs
    </span>
  </h1>

  <h1
    class="absolute we-had-arguments translate-y-[7px] text-center font-bold text-4xl font-sans uppercase text-steel-blue tracking-wide"
  >
    <span class="we-had">We had<br /></span>
    <span
      class="count text-espresso tracking-normal font-extraboldbold text-8xl"
    >
      3
    </span><br />
    <span class="argument">arguments...</span>
  </h1>

  <h1
    class="absolute translate-y-[7px] text-center font-bold text-4xl font-sans uppercase text-steel-blue tracking-wide"
  >
    <span class="and-went text-nowrap">And went thru</span>
    <span
      class="episode-count text-espresso tracking-normal font-extraboldbold text-8xl"
    >
      2
    </span><br />
    <span class="episode">episodes...</span>
  </h1>
</div>
