# Arquitetura do portfólio

## Stack e forma de entrega

O projeto é uma aplicação React com TypeScript e Vite. Framer Motion controla animações e transições; CSS Modules isolam estilos da aplicação, enquanto `src/global.css` define tokens, tipografia e estilos globais. A decisão de stack está registrada em [ADR 0001](adr/0001-react-vite-para-o-portfolio.md).

O Vite constrói duas entradas HTML estáticas para o mesmo bundle da aplicação:

```text
index.html       → /
en/index.html    → /en/
```

`vite.config.ts` declara ambas em `build.rollupOptions.input`. O deploy Vercel serve os arquivos MPA gerados; não adicione um rewrite de SPA genérico sem confirmar que ele preserva `/en/`, sitemap e assets.

## Mapa de módulos

| Arquivo | Responsabilidade |
| --- | --- |
| `src/main.tsx` | Ponto de entrada React e CSS global. |
| `src/App.tsx` | Casca da página: skip link, cabeçalho, navegação, controles e rodapé. |
| `src/components/PortfolioSections.tsx` | Seções do portfólio, estudos de caso, competências, trajetória e contato. |
| `src/components/ArchitectureMap.tsx` | Diagrama interativo das quatro áreas da plataforma. |
| `src/content/portfolioCopy.ts` | Fonte dos textos em PT/EN, rótulos e nomes dos domínios do diagrama. |
| `src/hooks/usePortfolioPreferences.ts` | Idioma derivado da rota e preferência de tema persistida no navegador. |
| `src/hooks/useAnchorNavigation.ts` | Navegação animada entre âncoras, atualização do fragmento e destaque de foco/chegada. |
| `src/App.module.css` | Estilos dos elementos da aplicação. |
| `src/global.css` | Tokens de tema, tipografia e regras globais. |
| `index.html`, `en/index.html` | Metadados indexáveis, dados estruturados e montagem do mesmo bundle em cada idioma. |

## Estado e navegação

- A rota inicial define o idioma: `/` inicia em português; caminhos iniciados por `/en` iniciam em inglês.
- O botão de idioma navega para a outra página HTML. Cada rota pode ser carregada diretamente e mantém seu próprio `<head>` inicial.
- A preferência de tema claro/escuro fica em `localStorage`; a preferência de idioma é a URL, não o armazenamento local.
- Links internos usam fragmentos (`#cases`, `#about`, `#contact`). `useAnchorNavigation` intercepta cliques simples, anima a rolagem e atualiza o histórico sem substituir a navegação padrão com modificadores de teclado.
- O menu móvel e o mapa de arquitetura são interativos; mantenha seus estados, rótulos e navegação por teclado ao refatorar.

## Composição e estilos

`App` controla a estrutura externa e passa o idioma para `PortfolioSections`. A cópia é escolhida por `content[language]`; não replique parágrafos diretamente nos componentes quando o texto pertence aos dois idiomas.

Os estilos de componente ficam no CSS Module. `global.css` contém as variáveis de cor e tipografia usadas pelos temas. Prefira reutilizar esses tokens a introduzir cores ou escalas paralelas.

## Limites arquiteturais

- Não há biblioteca de roteamento, backend, CMS, analytics nem formulário de contato: o contato usa `mailto:`.
- As telas internas do diagrama representam áreas conceituais do projeto apresentado; não são rotas nem aplicações deste portfólio.
- O conteúdo do corpo é montado pelo React no cliente. Os metadados de busca e compartilhamento são estáticos nos HTMLs para que cada URL comece com idioma, canonical, alternates e descrição corretos.
