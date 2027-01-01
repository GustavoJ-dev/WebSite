import { Component } from '@angular/core';
import { ContatoComponent } from './components/contato.component';
import { HeaderComponent } from './components/header.component';
import { HeroComponent } from './components/hero.component';
import { JornadaComponent } from './components/jornada.component';
import { ProjetosComponent } from './components/projetos.component';
import { QualificacoesComponent } from './components/qualificacoes.component';
import { SobreComponent } from './components/sobre.component';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, HeroComponent, JornadaComponent, SobreComponent, QualificacoesComponent, ProjetosComponent, ContatoComponent],
  template: `<app-header /><app-hero /><app-jornada /><app-sobre /><app-qualificacoes /><app-projetos /><app-contato />`,
})
export class App {}
