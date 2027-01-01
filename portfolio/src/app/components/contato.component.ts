import { Component } from '@angular/core';
import { PROFILE } from '../data/profile';
import { IconComponent } from '../shared/icon.component';

@Component({
  selector: 'app-contato',
  imports: [IconComponent],
  host: { style: 'display:contents' },
  template: `<section class="ct" id="contato" aria-label="Contato">
    <h2>Se interessou pelo meu perfil?</h2>
    <div class="avatar" role="img" aria-label="Foto de Gustavo Jesus" style="background-image: url(assets/img/contato.webp)"></div>
    <p>Estou em busca de oportunidades como <b>Analista de Sistemas e desenvolvimento de software</b>, onde possa aplicar meus conhecimentos, evoluir tecnicamente e contribuir para o desenvolvimento de soluções reais. Também estou aberto a explorar outras áreas da Tecnologia da Informação, aprender novas tecnologias e enfrentar desafios que ampliem minha experiência e visão sobre o desenvolvimento de software.</p>
<p>Se você está recrutando ou acredita que meu perfil pode agregar à sua equipe, será um prazer conversar!</p>
<p class="cta">Entre em contato pelas minhas redes:</p>
    <div class="social">
      @for (s of social; track s.icon) {
        <a [href]="s.url" target="_blank" rel="noopener"><i><app-icon [name]="s.icon" [size]="25" /></i>{{ s.label }}</a>
      }
    </div>
  </section>`,
})
export class ContatoComponent {
  protected readonly social = [
    { icon: 'wa', label: 'WhatsApp', url: PROFILE.whatsapp },
    { icon: 'linkedin', label: 'LinkedIn', url: PROFILE.linkedin },
    { icon: 'mail', label: 'E-mail', url: PROFILE.email },
    { icon: 'github', label: 'GitHub', url: PROFILE.github },
  ];
}
