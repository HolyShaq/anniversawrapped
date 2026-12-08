<script lang="ts">
  import { onDestroy, type Component } from "svelte";
  import gsap from "gsap";
  import { Slide, type SlideConfig } from "./Slide";

  export interface SlideEntry {
    slide: Slide;
    component: Component<{ slide: Slide }>;
  }

  let {
    entries,
    startIndex = 0,
  }: { entries: SlideEntry[]; startIndex: number } = $props();

  let stageEl: HTMLElement | null = $state(null);
  let currentIndex = $state(startIndex);
  let isTransitioning = $state(false);

  // Audio state
  let currentAudio: HTMLAudioElement | null = null;
  let currentAudioSrc: string | undefined = undefined;
  let audioFadeTween: gsap.core.Tween | null = null;
  let bgTween: gsap.core.Tween | null = null;

  const currentEntry = $derived(entries[currentIndex]);
  const currentSlide = $derived(currentEntry?.slide);

  // Set initial stage background color once stageEl mounts
  $effect(() => {
    if (stageEl && currentSlide) {
      gsap.set(stageEl, { backgroundColor: currentSlide.bgColor });
    }
  });

  function tweenBackground(targetColor: string): Promise<void> {
    if (!stageEl) return Promise.resolve();

    bgTween?.kill();

    return new Promise((resolve) => {
      bgTween = gsap.to(stageEl, {
        backgroundColor: targetColor,
        duration: 0.6,
        ease: "power2.inOut",
        onComplete: () => {
          bgTween = null;
          resolve();
        },
      });
    });
  }

  function transitionAudio(
    nextSrc?: string,
    targetVolume = 0.7,
  ): Promise<void> {
    audioFadeTween?.kill();

    // Same track as current slide: keep playing smoothly
    if (
      nextSrc &&
      nextSrc === currentAudioSrc &&
      currentAudio &&
      !currentAudio.paused
    ) {
      return new Promise((resolve) => {
        audioFadeTween = gsap.to(currentAudio, {
          volume: targetVolume,
          duration: 0.4,
          onComplete: () => {
            audioFadeTween = null;
            resolve();
          },
        });
      });
    }

    const fadeOutPromise = currentAudio
      ? new Promise<void>((resolve) => {
          const outgoing = currentAudio!;
          audioFadeTween = gsap.to(outgoing, {
            volume: 0,
            duration: 0.45,
            ease: "power1.out",
            onComplete: () => {
              outgoing.pause();
              outgoing.currentTime = 0;
              audioFadeTween = null;
              resolve();
            },
          });
        })
      : Promise.resolve();

    if (!nextSrc) {
      currentAudioSrc = undefined;
      return fadeOutPromise;
    }

    const incoming = new Audio(nextSrc);
    incoming.loop = true;
    incoming.volume = 0;
    currentAudio = incoming;
    currentAudioSrc = nextSrc;

    // Start playback (requires prior user gesture in most browsers)
    incoming.play().catch(() => {
      // Handle autoplay rejection if needed
    });

    const fadeInPromise = new Promise<void>((resolve) => {
      gsap.to(incoming, {
        volume: targetVolume,
        duration: 0.55,
        delay: 0.15,
        ease: "power1.in",
        onComplete: () => resolve(),
      });
    });

    return Promise.all([fadeOutPromise, fadeInPromise]).then(() => undefined);
  }

  async function goToNextSlide() {
    if (isTransitioning) return;

    const nextIndex = currentIndex + 1;
    if (nextIndex >= entries.length) {
      // Reached end of deck: optionally loop or show a summary state
      return;
    }

    isTransitioning = true;
    const nextSlide = entries[nextIndex].slide;

    try {
      await Promise.all([
        currentSlide ? currentSlide.exit() : Promise.resolve(),
        tweenBackground(nextSlide.bgColor),
        transitionAudio(nextSlide.audioSrc),
      ]);

      currentIndex = nextIndex;
    } finally {
      isTransitioning = false;
    }
  }

  function handleStageTap() {
    if (isTransitioning || !currentSlide) return;

    // If audio hasn't started yet on the very first tap, ensure it plays
    if (currentSlide.audioSrc && (!currentAudio || currentAudio.paused)) {
      transitionAudio(currentSlide.audioSrc);
    }

    const consumed = currentSlide.handleTap();
    if (!consumed) {
      goToNextSlide();
    }
  }

  onDestroy(() => {
    bgTween?.kill();
    audioFadeTween?.kill();
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.src = "";
      currentAudio = null;
    }
  });
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
  bind:this={stageEl}
  role="button"
  tabindex="0"
  aria-label="Advance presentation"
  onclick={handleStageTap}
  onkeydown={(event) => {
    if ((event.key === " " || event.code === "Space") && !event.repeat) {
      event.preventDefault();
      handleStageTap();
    }
  }}
  class="relative h-screen w-screen overflow-hidden select-none cursor-pointer"
>
  <!-- Optional story progress indicators -->
  <div
    class="pointer-events-none absolute top-4 right-4 left-4 z-20 flex gap-1.5"
  >
    {#each entries as entry, idx (entry.slide.id)}
      <div class="h-1 flex-1 overflow-hidden rounded-full bg-white/25">
        <div
          class="h-full bg-white transition-all duration-300 {idx <=
          currentIndex
            ? 'w-full'
            : 'w-0'}"
        ></div>
      </div>
    {/each}
  </div>

  <!-- Active slide component -->
  {#if currentEntry}
    {#key currentEntry.slide.id}
      {@const ActiveSlide = currentEntry.component}
      <ActiveSlide slide={currentEntry.slide} />
    {/key}
  {/if}
</div>
