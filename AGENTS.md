# Reino dos Macacos

Site de página única em Next.js. Hoje mostra uma página "em construção" (aviso, barra de progresso e lista de etapas); antes era uma página sobre macacos e primatas, e o nome do projeto ainda vem dela.

Versões, dependências e scripts estão no `package.json`: consulte lá em vez de assumir. Não atualize Next.js, React ou TypeScript sem o usuário pedir.

## Como o projeto é organizado

- Next.js com App Router: as rotas ficam em `app/`. Hoje existe só a página inicial.
- `app/layout.tsx` define o idioma, os metadados e as fontes (carregadas com `next/font`).
- `app/page.tsx` tem o conteúdo da página. As listas (como as etapas de andamento) ficam em arrays no topo do arquivo, e o JSX só percorre esses arrays, sem copiar markup.
- `app/globals.css` tem todos os estilos, em CSS puro, sem Tailwind nem biblioteca de componentes.

## Visual

- Tema de obra, com fundo de planta técnica, fitas de alerta amarelas e acento amarelo, nos modos claro e escuro (segue o sistema via `prefers-color-scheme`).
- Toda cor vem de um token CSS (`--bg`, `--fg`, `--accent`...). Nunca use uma cor fixa nos componentes, para os dois temas continuarem funcionando.
- Layout simples e responsivo: deve funcionar bem em celular, sem rolagem horizontal.
- Emojis usados como ilustração levam `aria-hidden`.

## Conteúdo

- Todo texto do site em português do Brasil, com acentuação correta.
- Informações factuais devem ser verdadeiras. Na dúvida, avise o usuário em vez de inventar.

## Convenções de trabalho

- Respostas e mensagens em português do Brasil.
- Commits no padrão Conventional Commits (`feat:`, `fix:`, `docs:`...), enviados direto para a branch `main`.
- O código é formatado com Prettier (`npm run format`; `npm run format:check` só confere).
- Um hook de pre-commit (Husky + lint-staged, configurado em `.husky/` e `.lintstagedrc.json`) roda o ESLint e o Prettier nos arquivos do commit. Ele corrige a formatação sozinho e bloqueia o commit se o lint achar qualquer problema.
- Antes de enviar uma mudança, rode `npm run lint` e `npm run build`, que também valida o TypeScript. O ESLint usa a config do Next (`eslint.config.mjs`).
- Mantenha este arquivo sem versões nem números que mudem com o tempo.
