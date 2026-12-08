# Instruções para agentes

Este repositório é o portfólio profissional de Lucas Bezerra dos Santos. Antes de alterar código, consulte a documentação pertinente:

- Leia [arquitetura](docs/architecture.md) ao alterar rotas, componentes, estado, navegação ou estilos compartilhados.
- Leia [conteúdo e SEO](docs/content-and-seo.md) ao editar textos, idioma, metadados, dados estruturados, sitemap ou rastreamento.
- Leia [qualidade e publicação](docs/quality-and-release.md) ao validar, preparar commits ou publicar.
- Consulte [GLOSSARY.md](GLOSSARY.md) e o [ADR da stack](docs/adr/0001-react-vite-para-o-portfolio.md) quando uma mudança afetar termos do domínio ou a arquitetura escolhida.

## Regras de manutenção

- Preserve a stack existente: React, TypeScript, Vite, Framer Motion e CSS Modules. Confira `package.json` antes de adicionar dependências.
- Trate `/` (português) e `/en/` (inglês) como duas entradas HTML de produção. Mudanças na lista de entradas precisam refletir em `vite.config.ts`.
- Mantenha o corpo das duas versões em `src/content/portfolioCopy.ts`. Mantenha o `<head>` inicial de cada idioma em `index.html` e `en/index.html`; crawlers e leitores de previews precisam receber metadados corretos no HTML inicial.
- Ao criar, renomear ou remover uma página indexável, atualize em conjunto os canonicals, alternates `hreflang`, JSON-LD e `public/sitemap.xml`. Preserve links de idioma recíprocos.
- Mantenha português e inglês semanticamente equivalentes. Ajuste textos, navegação, rótulos acessíveis, `lang`, title, description, Open Graph, Twitter Cards e JSON-LD da versão correspondente.
- Use apenas fatos profissionais e métricas já confirmados no conteúdo ou fornecidos pelo usuário. Respeite as ressalvas de contexto e privacidade descritas em [conteúdo e SEO](docs/content-and-seo.md).
- Preserve HTML semântico, navegação por teclado, rótulos acessíveis e a preferência por movimento reduzido. Não transforme informação em texto visível apenas por CSS.
- Faça commits pequenos, cada um com um assunto claro.

## Critério de conclusão

Para mudanças de código, confirme build e lint usando os scripts existentes. Para mudanças de rotas ou SEO, valide as duas páginas geradas, os metadados por idioma, o JSON-LD e a coerência do sitemap. Consulte [qualidade e publicação](docs/quality-and-release.md) para os passos e limites de validação externa.
