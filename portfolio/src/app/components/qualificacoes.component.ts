import { afterNextRender, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { CERTIFICATES } from '../data/certificates';
import { carouselPos, wrap } from '../shared/carousel';
import { TrustedHtmlPipe } from '../shared/html.pipe';

@Component({
  selector: 'app-qualificacoes',
  imports: [TrustedHtmlPipe],
  templateUrl: './qualificacoes.component.html',
  host: { style: 'display:contents', '(window:resize)': 'fit()' },
})
export class QualificacoesComponent {
  protected readonly certs = CERTIFICATES;
  protected readonly index = signal(0);
  protected readonly learning = signal<boolean[]>([]);
  protected readonly zoomed = signal(CERTIFICATES[0].image);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    afterNextRender(() => {
      this.fit();
      document.fonts.ready.then(() => this.fit());
    });
  }

  protected pos(i: number) {
    return carouselPos(i, this.index(), this.certs.length);
  }

  protected go(i: number) {
    this.index.set(wrap(i, this.certs.length));
  }

  protected setTab(i: number, value: boolean) {
    this.learning.update((list) => Object.assign([...list], { [i]: value }));
  }

  protected open(image: string) {
    this.zoomed.set(image);
    this.dialog().nativeElement.showModal();
  }

  protected onKey(e: KeyboardEvent) {
    const step = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0;
    if (!step) return;
    e.stopPropagation();
    this.go(this.index() + step);
  }

  /** De 768px para cima, ajusta a fonte para o texto ter a mesma altura do certificado. */
  protected fit() {
    this.host.nativeElement.querySelectorAll<HTMLElement>('.q').forEach((q) => {
      const text = q.querySelector<HTMLElement>('.txt')!;
      const image = q.querySelector<HTMLElement>('.zoom')!;
      text.style.height = text.style.fontSize = text.style.lineHeight = '';
      if (innerWidth < 768) return;
      const height = image.offsetHeight;
      for (let size = 18; size >= 11; size -= 0.1) {
        text.style.fontSize = size + 'px';
        if (text.offsetHeight <= height) break;
      }
      for (let line = 1.85; line >= 1.5; line -= 0.01) {
        text.style.lineHeight = String(line);
        if (text.offsetHeight <= height) break;
      }
      text.style.height = height + 'px';
    });
  }
}
