# Reino dos Macacos

Site de página única sobre macacos e primatas, feito para estudo e em português do Brasil. Apresenta uma introdução, alguns números curiosos e uma grade de cartões com espécies (nome, nome científico e uma descrição curta).

Versões, dependências e scripts estão no `package.json`: consulte lá em vez de assumir. Não atualize Next.js, React ou TypeScript sem o usuário pedir.

## Como o projeto é organizado

- Next.js com App Router: as rotas ficam em `app/`. Hoje existe só a página inicial.
- `app/layout.tsx` define o idioma, os metadados e as fontes (carregadas com `next/font`).
- `app/page.tsx` tem o conteúdo da página. Os dados (lista de espécies e números curiosos) ficam em arrays no topo do arquivo, e o JSX só percorre esses arrays. Para adicionar uma espécie, inclua um item na lista, sem copiar markup.
- `app/globals.css` tem todos os estilos, em CSS puro, sem Tailwind nem biblioteca de componentes.

## Visual

- Tema verde de floresta com um acento laranja, nos modos claro e escuro (segue o sistema via `prefers-color-scheme`).
- Toda cor vem de um token CSS (`--bg`, `--fg`, `--accent`...). Nunca use uma cor fixa nos componentes, para os dois temas continuarem funcionando.
- Layout simples e responsivo: deve funcionar bem em celular, sem rolagem horizontal.
- Os cartões de espécies usam emoji como ilustração, marcados com `aria-hidden`.

## Conteúdo

- Todo texto do site em português do Brasil, com acentuação correta.
- Informações sobre os animais devem ser verdadeiras (nome científico e curiosidades conferidos). Na dúvida, avise o usuário em vez de inventar.
- Descrições curtas, de uma a duas frases.

## Convenções de trabalho

- Respostas e mensagens em português do Brasil.
- Commits no padrão Conventional Commits (`feat:`, `fix:`, `docs:`...), enviados direto para a branch `main`.
- Antes de enviar uma mudança, rode `npm run build`, que também valida o TypeScript.
- Mantenha este arquivo sem versões nem números que mudem com o tempo.
