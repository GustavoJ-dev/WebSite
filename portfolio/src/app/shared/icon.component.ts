import { Component, computed, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ICONS } from '../data/icons';

/** Ícone SVG (traçado em viewBox 24x24) herdando a cor do texto. */
@Component({
  selector: 'app-icon',
  host: { style: 'display:contents' },
  template: `<svg
    [attr.width]="size()"
    [attr.height]="size()"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    [innerHTML]="path()"
  ></svg>`,
})
export class IconComponent {
  private readonly dom = inject(DomSanitizer);
  readonly name = input.required<string>();
  readonly size = input(26);
  // os traçados são constantes do próprio projeto (data/icons.ts), por isso são confiáveis
  protected readonly path = computed(() => this.dom.bypassSecurityTrustHtml(ICONS[this.name()] ?? ''));
}
