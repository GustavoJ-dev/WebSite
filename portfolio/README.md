# Gustavo Silva — Portfólio

Portfólio pessoal desenvolvido para apresentar minha trajetória, qualificações, tecnologias que venho estudando e projetos que construí. O site reúne minhas informações profissionais e formas de contato em uma experiência interativa.

## Tecnologias

- **Angular 22** — componentes standalone, signals e control flow
- **TypeScript**
- **HTML e SCSS**
- **Node.js e Express** — servidor para execução do build de produção

## Executar localmente

Pré-requisitos: Node.js e npm instalados.

```bash
npm install
npm start
```

A aplicação estará disponível em `http://localhost:4200`.

### Build e produção

```bash
npm run serve
```

Esse comando gera o build de produção e inicia o servidor Node.js em `http://localhost:3000`.

Para iniciar somente o servidor após gerar o build:

```bash
npm run build
npm run start:prod
```

Variáveis de ambiente do servidor:
- `PORT`: porta de execução (padrão: `3000`)
- `HOST`: endereço de bind (padrão: `0.0.0.0`)

## Organização do projeto

- `server/` — servidor Express
- `src/styles/` — estilos globais e estilos organizados por área
- `src/app/` — aplicação Angular
- `src/app/components/` — header e seções da página
- `src/app/shared/` — utilitários compartilhados
- `src/app/data/` — textos, qualificações, projetos e links
- `public/assets/img/` — imagens utilizadas na aplicação

Os textos, qualificações, projetos e links podem ser atualizados nos arquivos de dados em `src/app/data/`.

---

Desenvolvido por **Gustavo Silva**.

## Botões Docker Hub

Em `src/app/data/projects.ts`, preencha o campo `demo` com o link da imagem. Vazio, o botão aparece como "em breve".
