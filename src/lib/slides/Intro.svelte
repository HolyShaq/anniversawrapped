<script lang="ts">
  import { onMount, onDestroy } from "svelte";
  import type { Slide } from "../Slide";
  import HeartFilled from "../svgs/HeartFilled.svelte";
  import gsap from "gsap";
  import { SplitText } from "gsap/SplitText";

  let { slide }: { slide: Slide } = $props();
  let rootEl: HTMLElement;

  onMount(() => {
    slide.init(
      rootEl,
      (tl, addIdle) => {
        let split = SplitText.create(".subtitle", { type: "chars" });
        let textAmplitude = 4;
        let heartAmplitude = 40;

        tl
          // 1
          .from(".icon", {
            scale: 0,
            duration: 0.8,
            ease: "power4.inOut",
          })
          .call(() => {
            addIdle(
              gsap.to(".icon", {
                scale: 0.85,
                duration: 0.25,
                repeat: -1,
                yoyo: true,
                ease: "power2.inOut",
                repeatDelay: 0.4,
              }),
            );

            addIdle(
              gsap.fromTo(
                split.chars,
                { y: -textAmplitude },
                {
                  y: textAmplitude,
                  duration: 0.5,
                  ease: "sine.inOut",
                  stagger: {
                    each: 0.1,
                    repeat: -1,
                    yoyo: true,
                  },
                },
              ),
            );
          })
          .from(
            ".subtitle",
            {
              opacity: 0,
              duration: 1,
              ease: "power2.inOut",
            },
            ">",
          )
          .addPause()

          //2
          .call(
            () => {
              slide.killIdles();

              let topHearts = document.querySelectorAll(".top-heart");
              let bottomHearts = document.querySelectorAll(".bottom-heart");

              [topHearts, bottomHearts].forEach((set, i) => {
                addIdle(
                  gsap
                    .fromTo(
                      set,
                      {
                        y: i == 0 ? -heartAmplitude : heartAmplitude,
                      },
                      {
                        y: i == 0 ? heartAmplitude : -heartAmplitude,
                        duration: 0.8,
                        ease: "sine.inOut",
                        stagger: {
                          each: 0.12,
                          repeat: -1,
                          yoyo: true,
                        },
                      },
                    )
                    .progress(i == 0 ? 0.5 : 0.4),
                );
              });
            },
            [],
            ">.001",
          )
          .to(".icon", {
            scale: 10,
            duration: 0.5,
            ease: "power4.in",
          })
          .to(
            ".subtitle",
            {
              opacity: 0,
              y: "105%",
              duration: 0.5,
              ease: "power2.inOut",
            },
            "<",
          )
          .from(
            ".title, .top-heart, .bottom-heart",
            { opacity: 0, duration: 2 },
            ">0.001",
          )
          .addPause()

          // 3
          .to(".title, .top-heart, .bottom-heart", {
            opacity: 0,
            duration: 0.5,
          });
      },
      // Exit animation registered in init()
      () =>
        gsap.timeline().to(".title, .top-heart, .bottom-heart", {
          y: -28,
          opacity: 0,
          duration: 0.35,
          ease: "power2.in",
        }),
    );

    slide.enter();
  });

  onDestroy(() => {
    slide.destroy();
  });

  const heartCount = 12;
  const hearts = Array.from({ length: heartCount }, (_, i) => i);
</script>

<div bind:this={rootEl} class="grid size-full place-items-center">
  <!-- Icon acts as an eraser, revealing the gradient behind the white pill -->
  <div class="relative">
    <HeartFilled class="icon text-cherry-blossom size-64" />
    <p
      class="subtitle absolute font-sans -bottom-25 left-1/2 -translate-x-1/2 italic text-white text-nowrap"
    >
      Tap to continue...
    </p>

    <div
      class="absolute flex flex-col gap-64 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
    >
      <div class="flex gap-5">
        {#each [0, 1]}
          {#each hearts as heartIndex (heartIndex)}
            <HeartFilled class="top-heart size-8 text-white" />
          {/each}
        {/each}
      </div>

      <h1
        class="title text-center font-extrabold text-4xl font-sans uppercase text-white tracking-[.5rem]"
      >
        Happy<br />Anniversary!
      </h1>

      <div class="flex gap-5">
        {#each [0, 1]}
          {#each hearts as heartIndex (heartIndex)}
            <HeartFilled class="bottom-heart size-8 text-white" />
          {/each}
        {/each}
      </div>
    </div>
  </div>
</div>
