import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { JOURNEY } from '../data/journey';

@Component({
  selector: 'app-jornada',
  host: { style: 'display:contents', '(window:keydown)': 'onKey($event)' },
  template: `<section #root class="jornada" id="jornada" aria-label="Jornada">
    <div class="wrap">
      <div class="clip">
        <div class="track" [style.transform]="'translateX(' + -100 * index() + '%)'">
          @for (s of slides; track s.accent; let i = $index) {
            <article [attr.inert]="i === index() ? null : ''">
              <div class="img" [style.--i]="'url(' + s.image + ')'"></div>
              <h2>{{ s.lead }}<span>{{ s.accent }}</span></h2>
              <p>{{ s.text }}</p>
            </article>
          }
        </div>
      </div>
      <button id="prev" type="button" aria-label="Anterior" [disabled]="index() === 0" (click)="go(-1)">‹</button>
      <button id="next" type="button" aria-label="Próximo" [disabled]="index() === slides.length - 1" (click)="go(1)">›</button>
      <div class="count" aria-live="polite">{{ index() + 1 }} / {{ slides.length }}</div>
      <div class="end">
        <h3>Quer conhecer mais sobre minha evolução?</h3>
        <p>Explore as outras seções do portfólio e confira um pouco mais sobre meus estudos, tecnologias e projetos desenvolvidos ao longo dessa jornada.</p>
      </div>
    </div>
  </section>`,
})
export class JornadaComponent {
  protected readonly slides = JOURNEY;
  protected readonly index = signal(0);
  private readonly root = viewChild.required<ElementRef<HTMLElement>>('root');

  protected go(step: number) {
    this.index.update((i) => Math.max(0, Math.min(this.slides.length - 1, i + step)));
  }

  /** As setas do teclado só valem quando a Jornada está na tela. */
  protected onKey(e: KeyboardEvent) {
    const r = this.root().nativeElement.getBoundingClientRect();
    if (r.bottom < innerHeight * 0.3 || r.top > innerHeight * 0.7) return;
    if (e.key === 'ArrowLeft') this.go(-1);
    if (e.key === 'ArrowRight') this.go(1);
  }
}
