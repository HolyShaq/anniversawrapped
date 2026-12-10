<script lang="ts">
  import { innerWidth } from "svelte/reactivity/window";
  import SlideController, {
    type SlideEntry,
  } from "../lib/SlideController.svelte";
  import { Slide } from "../lib/Slide";
  import nettles from "../lib/assets/nettles.mp3"
  import runYourMouth from "../lib/assets/run_your_mouth.mp3"
  import tangerine from "../lib/assets/tangerine.mp3"
  import dustBowl from "../lib/assets/dust_bowl.mp3"
  import welcome2dtq from "../lib/assets/welcome2dtq.mp3"
  import kalapastangan from "../lib/assets/kalapastangan.mp3"
  import Intro from "../lib/slides/Intro.svelte";
  import Title from "../lib/slides/Title.svelte";
  import PostTitle from "../lib/slides/PostTitle.svelte";
  import Dates from "#lib/slides/Dates.svelte";
  import PhotoBooth from "#lib/slides/PhotoBooth.svelte";
  import Sad from "#lib/slides/Sad.svelte";
  import Asf from "#lib/slides/Asf.svelte";
  import Fit from "#lib/slides/Fit.svelte";
  import Exit from "#lib/slides/Exit.svelte";
  import TrueExit from "#lib/slides/TrueExit.svelte";

  // Defaults to true during SSR when innerWidth.current is undefined
  const isMobile = $derived((innerWidth.current ?? 0) <= 600);

  const deck: SlideEntry[] = [
    {
      slide: new Slide({
        id: "intro",
        bgColor: "#0D1B1E",
        audioSrc: tangerine,
      }),
      component: Intro,
    },
    {
      slide: new Slide({
        id: "title",
        bgColor: "#f4afb4ff",
        audioSrc: tangerine,
      }),
      component: Title,
    },
    {
      slide: new Slide({
        id: "post-title",
        bgColor: "#C3DBC5",
        audioSrc: tangerine,
      }),
      component: PostTitle,
    },
    {
      slide: new Slide({
        id: "dates",
        bgColor: "#f4dfb4ff",
        audioSrc: runYourMouth,
      }),
      component: Dates,
    },
    {
      slide: new Slide({
        id: "photobooth",
        bgColor: "#f4dfb4ff",
        audioSrc: nettles,
      }),
      component: PhotoBooth,
    },
    {
      slide: new Slide({
        id: "sad",
        bgColor: "#0D1B1E",
        audioSrc: dustBowl,
      }),
      component: Sad,
    },
    {
      slide: new Slide({
        id: "asf",
        bgColor: "#0D1B1E",
        audioSrc: welcome2dtq,
      }),
      component: Asf,
    },
    {
      slide: new Slide({
        id: "fit",
        bgColor: "#0D1B1E",
        audioSrc: welcome2dtq,
      }),
      component: Fit,
    },
    {
      slide: new Slide({
        id: "exit",
        bgColor: "#C3DBC5",
        audioSrc: kalapastangan,
      }),
      component: Exit,
    },
    {
      slide: new Slide({
        id: "true",
        bgColor: "#f4afb4ff",
        audioSrc: kalapastangan,
      }),
      component: TrueExit,
    },
  ];
</script>

{#if isMobile}
  <div
    role="button"
    tabindex="0"
    class="bg-ink-black relative h-dvh w-full select-none overflow-hidden"
    style="-webkit-tap-highlight-color: transparent;"
  >
    <SlideController startIndex={0} entries={deck} />
  </div>
{:else}
  <div
    class="flex h-dvh w-full flex-col items-center justify-center bg-neutral-950 px-6 text-center text-white"
  >
    <h1 class="text-xl font-bold">You're not supposed to be here...</h1>
    <p class="mt-2 max-w-xs text-sm text-neutral-400">
      Open this on your mobile phone pls!
    </p>
  </div>
{/if}
