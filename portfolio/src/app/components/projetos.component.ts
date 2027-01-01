import { NgTemplateOutlet } from '@angular/common';
import { afterNextRender, Component, computed, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { PROJECTS } from '../data/projects';
import { carouselPos, wrap } from '../shared/carousel';
import { mediaSignal } from '../shared/media';

const CLASSES = { active: 'on', left: 'l', right: 'r', hide: 'off' } as const;

/** Carrossel de projetos. No celular, o cartão vira para mostrar o texto. */
@Component({
  selector: 'app-projetos',
  imports: [NgTemplateOutlet],
  templateUrl: './projetos.component.html',
  host: { style: 'display:contents' },
})
export class ProjetosComponent {
  protected readonly projects = PROJECTS;
  protected readonly index = signal(0);
  protected readonly flipped = signal(false);
  protected readonly expanded = signal(false);
  protected readonly current = computed(() => this.projects[this.index()]);
  protected readonly small = mediaSignal('(max-width: 767px)');
  private readonly carousel = viewChild.required<ElementRef<HTMLElement>>('carousel');
  private timers: ReturnType<typeof setTimeout>[] = [];

  constructor() {
    let observer: IntersectionObserver | undefined;
    // Na primeira vez que a seção aparece no celular, o cartão vira e volta (1,5s).
    afterNextRender(() => {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting || !this.small()) return;
          observer!.disconnect();
          if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
          this.timers = [setTimeout(() => this.flipped.set(true), 500), setTimeout(() => this.flipped.set(false), 2000)];
        },
        { threshold: 0.7 },
      );
      observer.observe(this.carousel().nativeElement);
    });
    inject(DestroyRef).onDestroy(() => {
      observer?.disconnect();
      this.stopHint();
    });
  }

  protected pos(i: number) {
    return CLASSES[carouselPos(i, this.index(), this.projects.length)];
  }

  protected go(i: number) {
    this.stopHint();
    this.index.set(wrap(i, this.projects.length));
    this.flipped.set(false);
    this.expanded.set(false);
  }

  protected select(i: number) {
    if (this.small() && i === this.index()) {
      this.stopHint();
      this.flipped.update((v) => !v);
    } else this.go(i);
  }

  protected onKey(e: KeyboardEvent) {
    const step = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0;
    if (!step) return;
    e.stopPropagation();
    this.go(this.index() + step);
  }

  private stopHint() {
    this.timers.forEach(clearTimeout);
    this.timers = [];
  }
}
