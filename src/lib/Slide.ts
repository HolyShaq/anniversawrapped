import gsap from 'gsap';

export type ExitBuilder = () => gsap.core.Tween | gsap.core.Timeline;

export interface SlideConfig {
  id: string;
  bgColor: string;
  audioSrc?: string;
}

export class Slide {
  readonly id: string;
  readonly bgColor: string;
  readonly audioSrc?: string;

  private rootEl: HTMLElement | null = null;
  private exitBuilder: ExitBuilder | null = null;
  private ctx: gsap.Context | null = null;
  private timeline: gsap.core.Timeline | null = null;
  private idleTweens: gsap.core.Tween[] = [];
  private isExiting = false;

  constructor(config: SlideConfig) {
    this.id = config.id;
    this.bgColor = config.bgColor;
    this.audioSrc = config.audioSrc;
  }

  init(
    rootEl: HTMLElement,
    buildTimeline: (tl: gsap.core.Timeline, addIdle: (tween: gsap.core.Tween) => gsap.core.Tween) => void,
    exitBuilder?: ExitBuilder
  ) {
    this.rootEl = rootEl;
    this.exitBuilder = exitBuilder ?? null;

    this.ctx = gsap.context(() => {
      this.timeline = gsap.timeline({
        paused: true, defaults: {
          duration: 0.45,
          ease: "power2.out",
        }
      });

      const addIdle = (tween: gsap.core.Tween): gsap.core.Tween => {
        this.idleTweens.push(tween);
        return tween;
      };

      buildTimeline(this.timeline, addIdle);
    }, rootEl);
  }

  enter() {
    this.isExiting = false;
    this.timeline?.play(0);
  }

  handleTap(): boolean {
    if (!this.timeline || this.isExiting) return false;

    if (this.timeline.isActive()) {
      return true;
    }

    if (this.timeline.paused() && this.timeline.progress() < 1) {
      this.timeline.play();
      return true;
    }

    return false;
  }

  killIdles() {
    this.idleTweens.forEach((t) => t.kill());
    this.idleTweens = [];
  }

  exit(customExit?: ExitBuilder): Promise<void> {
    this.isExiting = true;
    this.timeline?.pause();
    this.killIdles();

    const builder =
      customExit ??
      this.exitBuilder ??
      (this.rootEl
        ? () => gsap.to(this.rootEl, { opacity: 0, duration: 0.35, ease: 'power2.in' })
        : null);

    if (!builder) {
      return Promise.resolve();
    }

    return new Promise((resolve) => {
      const anim = builder();
      anim.eventCallback('onComplete', () => resolve());
      anim.play();
    });
  }

  destroy() {
    this.idleTweens.forEach((t) => t.kill());
    this.idleTweens = [];
    this.ctx?.revert();
    this.ctx = null;
    this.timeline = null;
    this.rootEl = null;
    this.exitBuilder = null;
  }
}
