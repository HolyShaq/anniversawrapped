<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import gsap from 'gsap';
  import type { Slide } from '../Slide';

  let { slide }: { slide: Slide } = $props();
  let rootEl: HTMLElement;

  onMount(() => {
    slide.init(
      rootEl,
      (tl, addIdle) => {
        // Beat 1: Heading enters, vinyl spins on idle, then pauses for tap
        tl.from('.heading', { y: 24, opacity: 0, duration: 0.5, ease: 'power3.out' })
          .from('.vinyl', { scale: 0.7, opacity: 0, duration: 0.5, ease: 'back.out(1.6)' }, '-=0.25')
          .call(() => {
            addIdle(
              gsap.to('.vinyl', {
                rotation: 360,
                duration: 6,
                repeat: -1,
                ease: 'none'
              })
            );
          })
          .addPause();

        // Beat 2: Genre reveal + gentle pulse idle after tap
        tl.from('.genre-tag', { y: 20, opacity: 0, duration: 0.45, ease: 'power2.out' })
          .from('.stat-note', { opacity: 0, duration: 0.4 })
          .call(() => {
            addIdle(
              gsap.to('.genre-tag', {
                scale: 1.04,
                duration: 1.1,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
              })
            );
          })
          .addPause();

        tl.to('.genre-tag', { y: 1000, opacity: 0, duration: 0.45, ease: 'power2.out' })
          .to('.stat-note', { opacity: 0, duration: 0.4 })

      },
      // Exit animation registered in init()
      () =>
        gsap.timeline().to('.slide-content', {
          y: -28,
          opacity: 0,
          duration: 0.35,
          ease: 'power2.in'
        })
    );

    slide.enter();
  });

  onDestroy(() => {
    slide.destroy();
  });
</script>

<section bind:this={rootEl} class="slide grid h-full w-full place-items-center px-6 text-white">
  <div class="slide-content text-center">
    <p class="heading text-sm font-semibold tracking-widest uppercase text-white/75">
      Your #1 Genre
    </p>

    <div
      class="vinyl mx-auto my-6 h-30 w-30 rounded-full border-4 border-white/20 bg-[radial-gradient(circle,#181818_18%,#2b2b2b_20%,#111_65%,#333_100%)] shadow-xl"
      aria-hidden="true"
    ></div>

    <h1 class="genre-tag text-4xl font-extrabold tracking-tight sm:text-5xl">
      Synthwave
    </h1>

    <p class="stat-note mt-3 text-base text-white/80">
      1,890 minutes listened
    </p>
  </div>
</section>
