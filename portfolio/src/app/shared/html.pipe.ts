import { inject, Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

/** Texto próprio do projeto que traz <span class="o">destaques</span>. */
@Pipe({ name: 'trusted' })
export class TrustedHtmlPipe implements PipeTransform {
  private readonly dom = inject(DomSanitizer);
  transform(v: string): SafeHtml {
    return this.dom.bypassSecurityTrustHtml(v);
  }
}
