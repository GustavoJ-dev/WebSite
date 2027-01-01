import { Fact, TechSection } from './models';

export const FACTS: Fact[] = [
  {
    title: 'Perfil Profissional',
    text: 'Analista de Sistemas com foco em desenvolvimento Java, com interesse em aplicações bem estruturadas e escaláveis.',
  },
  {
    title: 'Evolução Técnica',
    text: 'Evoluindo meus conhecimentos nas ferramentas do Spring Framework e ampliando suas possibilidades por meio de tecnologias como mensageria, microsserviços e práticas de DevOps.',
  },
  {
    title: 'Metodologia de Trabalho',
    text: 'Trabalho focado na organização, no código limpo e na clareza dos objetivos e regras de negócio, prezando pelo cumprimento de prazos e pela colaboração com o time.',
  },
  {
    title: 'Postura Profissional',
    text: 'Perfil curioso, analítico e comprometido com prazos e responsabilidades, valorizando o aprendizado contínuo, a colaboração e a abertura para feedbacks e melhorias.',
  },
];

export const TECH_SECTIONS: TechSection[] = [
  {
    name: 'Java',
    subtitle: 'Minha linguagem principal, base de tudo que construo.',
    image: 'assets/img/t_java.webp',
    color: '#ffa534',
    paragraphs: [
      "Minha trajetória com Java começou pelos fundamentos da linguagem e, ao longo dos estudos e projetos, evoluiu para uma compreensão mais ampla de seu ecossistema e possibilidades. Tenho uma base consolidada em <span class='o'>Programação Orientada a Objetos</span> e utilizo recursos como <span class='o'>Collections Framework, Streams API e Interfaces Funcionais</span> para trabalhar com estruturas de dados, processamento de informações e construção de soluções mais organizadas e expressivas. Além da linguagem em si, conheço ferramentas, bibliotecas e frameworks que complementam o desenvolvimento Java, permitindo explorar diferentes abordagens e arquiteturas de software.",
      "É por meio dos meus projetos que transformo esses conhecimentos em prática, desenvolvendo funcionalidades, estruturando aplicações, trabalhando com persistência de dados e explorando diferentes abordagens de implementação. Projetos como <span class='o'>JavaStudiesHub, ShiftFlow e ScientificCalculator</span> representam etapas importantes dessa jornada, cada um trazendo desafios e oportunidades diferentes para aplicar conceitos, aprofundar meu raciocínio e evoluir como desenvolvedor. Mais do que utilizar a linguagem, busco compreender suas possibilidades e construir uma base sólida para desenvolver soluções cada vez mais completas dentro do ecossistema Java.",
    ],
    chips: ['Lambdas', 'Stream API', 'Collections Framework', 'Interfaces Funcionais', 'POO'],
  },
  {
    name: 'MySQL',
    subtitle: 'Modelagem, consultas e persistência dos dados.',
    image: 'assets/img/t_banco-de-dados.webp',
    color: '#d17bff',
    paragraphs: [
      "Meu contato com bancos de dados começou junto ao desenvolvimento em Java, quando percebi a importância de organizar e persistir informações para construir aplicações completas. Desde então, venho aprofundando meus conhecimentos em <span class='o'>SQL e MySQL</span>, explorando modelagem de dados, criação de tabelas, relacionamentos, consultas e operações CRUD. Também estudo conceitos de persistência e mapeamento objeto-relacional, entendendo como conectar o mundo dos objetos Java à estrutura dos bancos relacionais.",
      "Aplico esses conhecimentos em meus projetos práticos e acadêmicos, trabalhando com <span class='o'>JDBC, Spring Data JPA e Hibernate</span> para integrar aplicações e gerenciar dados. Também utilizo bancos como MySQL e H2, explorando diferentes cenários de desenvolvimento, testes e persistência, além de ambientes com Docker. Essa experiência me permite compreender melhor o ciclo de vida dos dados dentro de uma aplicação e desenvolver soluções com estruturas mais organizadas e consistentes.",
    ],
    chips: ['SQL', 'JDBC', 'Spring Data JPA', 'Hibernate', 'H2'],
  },
  {
    name: 'Git / GitHub',
    subtitle: 'Versionamento e colaboração em equipe.',
    image: 'assets/img/t_git-github.webp',
    color: '#eef24a',
    paragraphs: [
      "Utilizo <span class='o'>Git</span> para versionar meus projetos, acompanhar alterações no código e manter um histórico organizado do desenvolvimento. Trabalho com commits, branches e operações de sincronização, utilizando o controle de versão para organizar implementações e acompanhar a evolução das aplicações.",
      "No <span class='o'>GitHub</span>, mantenho meus repositórios e projetos documentados, compartilhando implementações práticas e registrando minha evolução como desenvolvedor. Também utilizo a plataforma para organizar meus estudos, acompanhar alterações e manter meus projetos acessíveis para consulta e colaboração.",
    ],
    chips: ['Commits', 'Branches', 'GitHub', 'GitHub Actions'],
  },
  {
    name: 'Spring Boot / Maven',
    subtitle: 'APIs REST rápidas e organizadas, com dependências sob controle.',
    image: 'assets/img/t_spring-boot-maven.webp',
    color: '#86ef3c',
    paragraphs: [
      "A partir dos conhecimentos que fui construindo com Java, o próximo passo natural foi explorar o desenvolvimento de APIs com o <span class='o'>Spring Framework</span>. Com ele, comecei a aprofundar meus estudos em requisições e respostas HTTP, endpoints, verbos e criação de rotas, além de explorar recursos de segurança com <span class='o'>Spring Security</span>. Foi uma evolução que me permitiu ampliar minha visão sobre o desenvolvimento back-end e entender melhor como as aplicações se comunicam e funcionam por trás de suas interfaces.",
      "Nesse caminho, o <span class='o'>Spring Boot</span> se tornou um grande aliado, simplificando configurações e tornando o desenvolvimento mais produtivo, enquanto o <span class='o'>Maven</span> facilita o gerenciamento de dependências e a organização dos projetos. Também venho explorando diferentes recursos do ecossistema, como Spring Web, Spring Data JPA e Spring Cloud, aplicando seus conceitos em projetos práticos e acadêmicos. Com essas ferramentas, consigo desenvolver APIs, trabalhar com persistência de dados, estruturar regras de negócio e explorar arquiteturas mais completas, tornando meus projetos cada vez mais interessantes e aprofundando continuamente meus conhecimentos em Java.",
    ],
    chips: ['Spring Web', 'Spring Security', 'Spring Data JPA', 'Spring Cloud', 'Maven'],
  },
  {
    name: 'Postman / Swagger',
    subtitle: 'Testar e documentar as APIs.',
    image: 'assets/img/t_postman-swagger.webp',
    color: '#2de6c8',
    paragraphs: [
      "Utilizo <span class='o'>Postman</span> para realizar requisições HTTP e validar o funcionamento de APIs REST. Por meio dele, verifico endpoints, métodos HTTP, parâmetros, códigos de status e respostas em JSON, simulando diferentes situações de comunicação entre clientes e aplicações back-end.",
      "Também estudo <span class='o'>OpenAPI e Swagger</span> para documentar APIs e facilitar a visualização de seus recursos, parâmetros e respostas. Meu objetivo é construir serviços mais fáceis de compreender, testar e integrar, mantendo a documentação alinhada ao funcionamento das aplicações.",
    ],
    chips: ['OpenAPI', 'REST', 'HTTP', 'JSON'],
  },
  {
    name: 'Docker',
    subtitle: 'Containers e orquestração para rodar em qualquer ambiente.',
    image: 'assets/img/t_docker-kubernetes.webp',
    color: '#4aa8ff',
    paragraphs: [
      "Meu contato com <span class='o'>Docker</span> surgiu da necessidade de compreender melhor como as aplicações são executadas e como seus ambientes podem ser organizados. Desde então, venho explorando o uso de containers, criação de ambientes isolados e configuração de serviços, utilizando também <span class='o'>Docker Compose</span> para facilitar a organização e execução de diferentes componentes. Paralelamente, venho ampliando meus conhecimentos em <span class='o'>Kubernetes</span>, explorando conceitos de orquestração, gerenciamento e comunicação entre containers, além de como essas ferramentas contribuem para aplicações distribuídas.",
      'Aplico esses conhecimentos em meus projetos práticos, utilizando containers para configurar ambientes de desenvolvimento, executar bancos de dados como MySQL e facilitar a integração com aplicações Java. O Docker também me permite trabalhar com ambientes mais consistentes e organizados, enquanto os estudos com Kubernetes ampliam minha compreensão sobre implantação, escalabilidade e gerenciamento de aplicações. Dessa forma, venho construindo uma visão cada vez mais abrangente sobre infraestrutura e execução de software, aproximando o desenvolvimento das práticas utilizadas em ambientes modernos.',
    ],
    chips: ['Containers', 'Docker Compose', 'Kubernetes', 'Orquestração'],
  },
  {
    name: 'Microsserviços',
    subtitle: 'Sistemas divididos em serviços pequenos e independentes.',
    image: 'assets/img/t_microsservicos.webp',
    color: '#ff5ea8',
    paragraphs: [
      "Estou aprofundando meus conhecimentos em <span class='o'>arquitetura de microsserviços</span>, explorando como dividir aplicações em serviços menores e independentes, cada um responsável por determinadas funcionalidades do sistema. Estudo conceitos de comunicação entre serviços, integração por APIs REST e organização de aplicações distribuídas.",
      "Meus estudos envolvem o ecossistema <span class='o'>Spring Cloud</span> e seus recursos para integração e gerenciamento de serviços. Também estou explorando conceitos de comunicação assíncrona e mensageria, buscando compreender como tecnologias como Kafka e RabbitMQ podem contribuir para a comunicação e a integração entre diferentes componentes.",
    ],
    chips: ['Spring Cloud', 'Eureka', 'Kafka', 'RabbitMQ'],
  },
  {
    name: 'JUnit 5 / Mockito',
    subtitle: 'Testes para evoluir o código com segurança.',
    image: 'assets/img/t_junit5-mockito.webp',
    color: '#b1ff34',
    paragraphs: [
      "Utilizo <span class='o'>JUnit 5</span> para desenvolver testes automatizados e verificar se as funcionalidades das aplicações apresentam os resultados esperados. Também trabalho com <span class='o'>Mockito</span> para criar objetos simulados e isolar dependências, permitindo testar componentes individualmente sem depender diretamente de outros serviços ou recursos externos e <span class='o'>TestContainers</span> para simular bancos de dados reais na aplicação.",
      "Em projetos práticos e acadêmicos aplico essas ferramentas principalmente nos testes unitários da camada de serviços, validando regras de negócio, comportamentos e possíveis cenários de erro. Também utilizo recursos como <span class='o'>AssertJ, TestContainers e JaCoCo</span> nos estudos de testes, buscando melhorar a confiabilidade e a cobertura das aplicações.",
    ],
    chips: ['AssertJ', 'JaCoCo', 'TestContainers', 'Testes unitários', 'Mockito'],
  },
  {
    name: 'DevOps',
    subtitle: 'Automação de build, testes e entrega.',
    image: 'assets/img/t_devops.webp',
    color: '#a78bfa',
    paragraphs: [
      "Estou desenvolvendo conhecimentos em <span class='o'>práticas DevOps</span>, buscando compreender como aproximar desenvolvimento e operações por meio da automação, padronização de ambientes e melhoria contínua dos processos de entrega. Tenho direcionado meus estudos para <span class='o'>integração e entrega contínua (CI/CD)</span>, containerização, infraestrutura e observabilidade.",
      "Tenho explorado ferramentas como <span class='o'>GitHub Actions</span> e <span class='o'>Jenkins</span> para automação de pipelines, <span class='o'>Docker</span> e <span class='o'>Kubernetes</span> para gerenciamento de ambientes e containers, além de conceitos de rastreamento distribuído com <span class='o'>Zipkin</span> e descoberta de serviços com <span class='o'>Eureka</span>. Também aplico conhecimentos de testes automatizados com JUnit, buscando compreender melhor o ciclo de desenvolvimento, validação, implantação e acompanhamento de aplicações.",
    ],
    chips: ['CI/CD', 'GitHub Actions', 'Docker', 'Nuvem'],
  },
];
