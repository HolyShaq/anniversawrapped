<script lang="ts">
  import { onDestroy, onMount } from "svelte";
  import { Slide } from "../Slide";
  import gsap from "gsap";
  import photoboothA from "../assets/photobooth_1.jpg";
  import photoboothB from "../assets/photobooth_2.jpg";
  import photoboothC from "../assets/photobooth_3.jpg";
  import photoboothD from "../assets/photobooth_4.jpg";
  import photoboothE from "../assets/photobooth_5.jpg";
  import whoosh from "../assets/whoosh.mp3";

  let { slide }: { slide: Slide } = $props();
  let rootEl: HTMLElement;

  let photoboothPictures = [
    {
      image: photoboothA,
      location: "SM Megamall",
      date: "December 14, 2026",
    },
    {
      image: photoboothB,
      location: "SM Manila",
      date: "March 15, 2026",
    },
    {
      image: photoboothC,
      location: "SM Angono",
      date: "May 2, 2026",
    },
    {
      image: photoboothD,
      location: "Organica Exhibit",
      date: "March 28, 2026",
    },
    {
      image: photoboothE,
      location: "SM Mall of Asia",
      date: "November 7, 2026",
    },
  ];

  onMount(() => {
    const whooshSfx = new Audio(whoosh);
    slide.init(
      rootEl,
      // Timeline
      (tl, addIdle) => {
        tl.set(rootEl, { background: "#0D1B1E" });
        tl.from(".took-pics", { opacity: 0, y: "110%", duration: 1 })
          .to(".container", { yPercent: "-=17", duration: 0.8 }, "<")
          .addPause();

        tl.to(".viewport", {
          scale: 0.5,
          duration: 0.6,
          ease: "power2.inOut",
        })
          .to(
            ".viewport",
            {
              x: "690px",
              duration: 2,
              ease: "power2.inOut",
              onStart: () => whooshSfx.play(),
            },
            "<+0.05",
          )
          .to(
            ".viewport",
            {
              scale: 1,
              x: "1398px",
              duration: 1.5,
              ease: "power2.inOut",
              delay: 0.3,
            },
            ">-0.5",
          )
          .addPause()
          .to(".viewport", {
            scale: 1,
            x: "-=268px",
            duration: 1,
            ease: "power2.inOut",
          })
          .addPause()
          .to(".viewport", {
            scale: 1,
            x: "-=268px",
            duration: 1,
            ease: "power2.inOut",
          })
          .addPause()
          .to(".viewport", {
            scale: 1,
            x: "-=268px",
            duration: 1,
            ease: "power2.inOut",
          })
          .set(".bomb:not(.but)", { visibility: "visible" })
          .set(".container", { visibility: "hidden" })
          .addPause()
          .to(".viewport", {
            scale: 1,
            x: "-=268px",
            duration: 1,
            ease: "power2.inOut",
          })
          .addPause()
          .to(".viewport", {
            scale: 1,
            x: "-=214px",
            duration: 0.8,
            ease: "power2.inOut",
          })
          .addPause();

        tl.to(".bomb", {
          y: "-=40px",
          duration: 0.8,
          ease: "power2.inOut",
        })
          .to(
            ".but",
            {
              opacity: 1,
            },
            "<+.2",
          )
          .to(
            ".bomb:not(.but), .photobooths",
            {
              opacity: 0.5,
            },
            "<",
          );
      },
      // Exit
      () =>
        gsap
          .timeline()
          .to(".bomb:not(.but), .photobooths", { opacity: 0 })
          .to(
            ".but",
            { x: "+1px", y: "-295px", rotate: "0deg", duration: 1 },
            "<",
          ),
    );

    slide.enter();
  });

  onDestroy(() => {
    slide.destroy();
  });
</script>

<div bind:this={rootEl} class="grid size-full place-items-center">
  <div class="viewport relative">
    <div class="container flex flex-col gap-10 translate-y-[40%]">
      <h1
        class="say-cheese text-center font-bold text-5xl font-sans uppercase text-steel-blue tracking-normal"
      >
        Say
        <span
          class="count text-tea-green tracking-normal font-extraboldbold text-5xl"
        >
          cheese
        </span>
        !
      </h1>

      <h1
        class="took-pics text-center font-bold text-3xl font-sans uppercase text-steel-blue tracking-normal"
      >
        We took pics in<br />
        <span class="text-tea-green font-extrabold">FIVE</span> photobooths!
      </h1>

      <h1
        class="smile text-center font-bold text-3xl font-sans uppercase text-ink-black tracking-[.5rem]"
      >
        :)
      </h1>
    </div>

    <div class="photobooths absolute right-290 top-[-267px]">
      <div class="flex gap-12 mt-8">
        {#each photoboothPictures as picture}
          <div class="flex shrink-0 flex-col gap-4">
            <img
              class="w-55 h-[673.3px] object-cover border-steel-blue border-4 shadow-2xl rounded-3xl"
              src={picture.image}
              alt=""
            />
            <div class="flex flex-col text-steel-blue items-center">
              <p class="font-bold">{picture.location}</p>
              <p class="italic text-xs">{picture.date}</p>
            </div>
          </div>
        {/each}
      </div>
    </div>

    <div
      class="bomb invisible absolute rotate-90 top-[80px] right-[40px] text-nowrap"
    >
      <h1
        class="say-cheese text-center font-bold text-5xl font-sans uppercase text-steel-blue tracking-normal"
      >
        We look so
        <span
          class="count text-tea-green tracking-normal font-extraboldbold text-5xl"
        >
          CUTE
        </span>
        !
      </h1>
    </div>

    <div
      class="bomb but absolute opacity-0 rotate-90 top-[390px] right-[220px] text-nowrap"
    >
      <h1
        class="say-cheese text-center font-bold text-5xl font-sans uppercase text-steel-blue tracking-normal"
      >
        BUT.
      </h1>
    </div>
  </div>
</div>
