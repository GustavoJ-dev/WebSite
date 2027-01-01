import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';

@Component({
  selector: 'app-header',
  host: { style: 'display:contents' },
  template: `<header class="top">
    <a class="brand" href="#inicio">Gustavo <span>Jesus</span></a>
    <nav aria-label="Seções">
      @for (l of links; track l.id) {
        <a [href]="'#' + l.id" [class.on]="active() === l.id">{{ l.label }}</a>
      }
    </nav>
  </header>`,
})
export class HeaderComponent {
  protected readonly links = [
    { id: 'inicio', label: 'Início' },
    { id: 'jornada', label: 'Jornada' },
    { id: 'sobre', label: 'Sobre' },
    { id: 'qualificacoes', label: 'Qualificações' },
    { id: 'projetos', label: 'Projetos' },
    { id: 'contato', label: 'Contato' },
  ];
  protected readonly active = signal('inicio');

  constructor() {
    const mark = () => {
      let current = 'inicio';
      for (const { id } of this.links.slice(1)) {
        const el = document.getElementById(id);
        const atEnd = id === 'contato' && innerHeight + scrollY >= document.body.scrollHeight - 4;
        if (el && (el.getBoundingClientRect().top < innerHeight / 2 || atEnd)) current = id;
      }
      this.active.set(current);
    };
    afterNextRender(() => {
      addEventListener('scroll', mark, { passive: true });
      mark();
    });
    inject(DestroyRef).onDestroy(() => removeEventListener('scroll', mark));
  }
}
