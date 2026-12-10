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
        let split = SplitText.create(".subtitle", { type: "chars" });
        let textAmplitude = 4;

        addIdle(
          gsap
            .fromTo(
              split.chars,
              { y: -textAmplitude },
              {
                y: textAmplitude,
                duration: 0.6,
                ease: "sine.inOut",
                stagger: {
                  each: 0.1,
                  repeat: -1,
                  yoyo: true,
                },
              },
            )
            .progress(0.8),
        );

        tl.from(".title-1", { opacity: 0, y: "110%", duration: 1 }).from(
          ".subtitle",
          { opacity: 0, y: "110%", duration: 1, stagger: 0.5 },
        );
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

<div bind:this={rootEl} class="relative grid size-full place-items-center">
  <h1
    class="absolute top-70 title-1 text-center font-extrabold text-7xl leading-25 font-sans uppercase text-espresso tracking-[.5rem]"
  >
    I love you
  </h1>

  <p
    class="subtitle absolute top-130 left-27 font-sans italic text-espresso text-nowrap"
  >
    Earnestly
  </p>

  <p
    class="subtitle absolute top-130 left-55 font-sans italic text-espresso text-nowrap"
  >
    Vividly
  </p>

  <p
    class="subtitle absolute top-145 left-36 font-sans italic text-espresso text-nowrap"
  >
    Deafeningly
  </p>
</div>
