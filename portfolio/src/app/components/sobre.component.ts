import { Component, signal } from '@angular/core';
import { FACTS, TECH_SECTIONS } from '../data/about';
import { TrustedHtmlPipe } from '../shared/html.pipe';
import { mediaSignal } from '../shared/media';

/** Apresentação e carrossel de tecnologias. No celular, tocar na imagem mostra o texto. */
@Component({
  selector: 'app-sobre',
  imports: [TrustedHtmlPipe],
  templateUrl: './sobre.component.html',
  host: { style: 'display:contents' },
})
export class SobreComponent {
  protected readonly facts = FACTS;
  protected readonly techs = TECH_SECTIONS;
  protected readonly index = signal(0);
  protected readonly flipped = signal(false);
  protected readonly small = mediaSignal('(max-width: 767px)');

  protected go(step: number) {
    this.index.update((i) => Math.max(0, Math.min(this.techs.length - 1, i + step)));
    this.flipped.set(false);
  }

  protected toggle() {
    if (this.small()) this.flipped.update((v) => !v);
  }

  protected onKey(e: KeyboardEvent) {
    const step = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0;
    if (!step) return;
    e.stopPropagation();
    this.go(step);
  }
}
