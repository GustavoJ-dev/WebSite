import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  host: { style: 'display:contents' },
  template: `<main class="hero" id="inicio" style="--hero: url(assets/img/hero.webp)">
    <div>
      <h1>Analista de Sistemas <span>Java</span></h1>
      <p class="tag">Trabalhando com escalabilidade, propósito e inovação.</p>
      <p class="bio">Construindo e mantendo aplicações com Java e seus fundamentos, aplicando-os na construção e infraestrutura de aplicações back-end. Busco compreender como, quando e por que utilizar cada tecnologia, explorando seus recursos e possibilidades da melhor forma.
      Acredito que um bom software vai além de simplesmente funcionar: precisa ser bem estruturado, confiável e preparado para evoluir. É essa visão que levo aos meus projetos, explorando tecnologias como Java,
      <span style="color:#6db33f;font-weight:700">Spring Boot</span>, <span style="color:#2dd4bf;font-weight:700">microsserviços</span>, <span style="color:#3ba4f5;font-weight:700">Docker</span> e desenvolvimento de <span style="color:#ffd166;font-weight:700">APIs REST</span>.</p>
    </div>
  </main>`,
})
export class HeroComponent {}
