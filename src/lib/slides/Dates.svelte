<script lang="ts">
  import { onDestroy, onMount } from "svelte";
  import { Slide } from "../Slide";
  import SplitText from "gsap/SplitText";
  import gsap from "gsap";
  import Camera from "#lib/svgs/Camera.svelte";
  import flash from "#lib/assets/flash_sfx.mp3";

  let { slide }: { slide: Slide } = $props();
  let rootEl: HTMLElement;

  const tally = [
    { label: "Food Date", count: 53 },
    { label: "Cafe Date", count: 27 },
    { label: "Watch Date", count: 12 },
    { label: "Mall Date", count: 6 },
    { label: "Samgyup Date", count: 4 },
    { label: "Shopping Date", count: 4 },
    { label: "Bar Date", count: 3 },
    { label: "Claypot Date", count: 3 },
    { label: "Game Date", count: 3 },
    { label: "Jamming Date", count: 3 },
    { label: "KMart Date", count: 3 },
    { label: "Walk Date", count: 3 },
    { label: "Cleaning Date", count: 2 },
    { label: "Badminton Date", count: 1 },
    { label: "Balibago Date", count: 1 },
    { label: "Beach Date", count: 1 },
    { label: "Cooking Date", count: 1 },
    { label: "Ice Skating Date", count: 1 },
    { label: "Organica Date", count: 1 },
    { label: "Painting Date", count: 1 },
    { label: "Park Date", count: 1 },
    { label: "Risci Date", count: 1 },
  ];

  onMount(() => {
    const flashSfx = new Audio(flash);
    slide.init(
      rootEl,
      // Timeline
      (tl, addIdle) => {
        let split = SplitText.create(".more", { type: "chars" });
        let textAmplitude = 5;

        let tallyList = document.querySelectorAll(".tally-item");

        addIdle(
          gsap.fromTo(
            split.chars,
            { y: -textAmplitude },
            {
              y: textAmplitude,
              duration: 0.8,
              ease: "sine.inOut",
              stagger: {
                each: 0.2,
                repeat: -1,
                yoyo: true,
              },
            },
          ),
        );

        tl.from(".weve-had", { opacity: 0, y: "110%", duration: 1 }, "<")
          .addPause()
          .from(".specific", { opacity: 0, y: "110%", duration: 1 })
          .to(".container", { y: "-10%", duration: 0.8 }, "<")
          .addPause()

          .to(".container", {
            opacity: 0,
            y: "-600%",
            duration: 0.6,
          })
          .from(
            ".more-specific",
            {
              opacity: 0,
              y: "600%",
              duration: 0.6,
            },
            "<",
          )
          .addPause()

          .to(".container-2", {
            y: "-300px",
            duration: 0.6,
          })
          .from(
            tallyList,
            {
              opacity: 0,
              xPercent: gsap.utils.wrap([-100, 100]),
              stagger: 0.05,
            },
            "<+0.3",
          );
      },
      // Exit
      () =>
        gsap
          .timeline()
          .to(".camera", {
            y: "-520",
            duration: 1,
            ease: "power2.out",
          })
          .to(".camera", { rotate: "10deg", ease: "none", duration: 0.8 }, "<")
          .to(
            ".flash",
            { opacity: 1, duration: 0.1, onStart: () => flashSfx.play() },
            ">-.0.5",
          )
          .to(".flash", { opacity: 0, duration: 2, delay: 0.5 })
          .set(".container, .container-2, .camera", { display: "none" }, "<")
          .set(rootEl, { background: "#0D1B1E" }, "<")
          .set(".next-slide", { display: "grid" }, "<"),
    );

    slide.enter();
  });

  onDestroy(() => {
    slide.destroy();
  });
</script>

<div bind:this={rootEl} class="relative size-full">
  <div
    class="next-slide hidden bg-ink-black absolute inset-0 size-full place-items-center"
  >
    <h1
      class="text-center font-bold text-5xl font-sans uppercase text-steel-blue tracking-normal"
    >
      Say
      <span
        class="count text-tea-green tracking-normal font-extraboldbold text-5xl"
      >
        cheese
      </span>
      !
    </h1>
  </div>

  <div class="flash opacity-0 absolute inset-0 bg-amber-50 z-20"></div>

  <div
    class="camera absolute rotate-[-30deg] top-full left-1/2 -translate-x-1/2 z-10"
  >
    <Camera />
  </div>

  <div
    class="container absolute bottom-0 flex flex-col gap-5 translate-y-[50%]"
  >
    <h1
      class="weve-had text-center font-bold text-3xl font-sans uppercase text-ink-black tracking-wide"
    >
      We've had lots<br />of dates
    </h1>

    <h1
      class="specific text-center font-bold text-3xl font-sans uppercase text-ink-black tracking-wide"
    >
      <span
        class="count text-espresso tracking-normal font-extraboldbold text-5xl"
      >
        136
      </span>
      to be<br />
      more specific.
    </h1>
  </div>

  <div
    class="absolute top-90 left-1/2 -translate-x-1/2 container-2 flex flex-col gap-4"
  >
    <h1
      class="more-specific text-center font-bold text-nowrap text-3xl font-sans uppercase text-ink-black tracking-wide"
    >
      But to be more<br />
      <span
        class="more text-espresso tracking-normal font-extraboldbold text-5xl"
      >
        MORE
      </span><br />
      specific...
    </h1>

    <div class="tally flex flex-col gap-0 items-center">
      {#each tally as item}
        <div class="tally-item flex items-center gap-1 text-xl">
          <h1
            class="text-center text-xl font-sans text-ink-black tracking-wide"
          >
            {item.label}
          </h1>
          <span
            class="text-espresso tracking-normal font-bold text-xl"
          >
            {item.count}
          </span>
        </div>
      {/each}
    </div>
  </div>
</div>
