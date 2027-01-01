/** Tipos dos dados exibidos no portfólio. */

export interface ProfileLinks {
  github: string;
  linkedin: string;
  email: string;
  emailAddr: string;
  whatsapp: string;
}

export interface Fact {
  title: string;
  text: string;
}

/** Bloco da aba "Quem sou": uma tecnologia com texto, imagem e chips. Os parágrafos aceitam <span class="o">destaque</span>. */
export interface TechSection {
  name: string;
  subtitle: string;
  image: string;
  color: string;
  paragraphs: string[];
  chips: string[];
}

export interface Certificate {
  title: string;
  short: string;
  platform: string;
  instructors: string;
  date: string;
  hours: string;
  image: string;
  code: string;
  color: string;
  intro: string;
  learned: string[];
  journey: string[];
}

export interface Project {
  title: string;
  stack: string[];
  image: string;
  intro: string;
  more: string[];
  code: string;
  demo: string;
  showDemo: boolean;
}

export interface JourneySlide {
  lead: string;
  accent: string;
  image: string;
  text: string;
}
