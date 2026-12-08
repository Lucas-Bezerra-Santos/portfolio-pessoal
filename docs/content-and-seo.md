# Conteúdo e SEO

## Fontes de verdade

- Textos visíveis das duas versões: `src/content/portfolioCopy.ts`.
- Metadados, canonical, alternates e JSON-LD em português: `index.html`.
- Os mesmos elementos em inglês: `en/index.html`.
- URLs submetidas aos mecanismos: `public/sitemap.xml`.
- Política de rastreamento e referência ao sitemap: `public/robots.txt`.

Mantenha as versões localizadas em sincronia. O idioma deve estar correto já no HTML entregue, não apenas depois da hidratação React.

## Checklist ao editar ou criar páginas

Para cada idioma, confira:

1. URL, `<html lang>`, title e meta description.
2. Canonical autorreferente à própria versão.
3. Alternates `hreflang` recíprocos para `pt-BR`, `en` e `x-default`.
4. Open Graph (`type`, `locale`, `site_name`, `title`, `description`, `url`) e Twitter Card.
5. JSON-LD com URL e idioma corretos, ligado à entidade Person e ao WebSite.
6. Conteúdo visível traduzido, heading principal único e links acessíveis.
7. Sitemap com URLs absolutas e as mesmas alternates.

Ao adicionar uma nova página indexável, atualize os HTMLs correspondentes e o sitemap. Não inclua URLs de fragmento, páginas de preview ou páginas que não devam aparecer na busca. Para uma mudança de domínio, procure e atualize todas as ocorrências do host em HTML e sitemap, depois valide os canonicals e o sitemap gerado.

## Integridade do conteúdo

Use `src/content/portfolioCopy.ts` como referência para fatos publicáveis. Preserve o escopo e as ressalvas das métricas:

- `5M+` descreve o alcance informado do ecossistema, não usuários do fluxo apresentado nem total da carreira.
- `04` são aplicações modernizadas no recorte descrito.
- `60+` issues foram especificadas; `20+` foram implementadas pelo autor naquele fluxo. A contribuição nas demais foi coordenação e revisão.
- O estudo sobre progressão escolar não quantifica adoção ou prazo de entrega.
- O projeto legado descreve resultados qualitativos, sem resultados operacionais quantificados.
- Detalhes de issues e projetos privados não devem ser publicados.

Datas, cargo, empregador, formação, serviços, certificações e métricas devem permanecer apoiados por informação publicada ou fornecida pelo usuário. Se houver dúvida, descreva apenas o que está confirmado ou peça confirmação antes de alterar o fato.

## Semântica e acessibilidade

Use headings em ordem lógica e HTML semântico. Não adicione ALT a algo que não seja imagem: o diagrama SVG atual tem `role="img"` e `aria-label`. Imagens futuras precisam de texto alternativo que descreva seu conteúdo; decoração deve ter alternativa vazia quando apropriado. Mantenha os links sociais e contatos com nomes compreensíveis e o conteúdo principal utilizável sem animação.

## Dados estruturados

Os HTMLs têm um grafo JSON-LD com `Person`, `WebSite` e `ProfilePage`. Os `@id`, `url` e `inLanguage` da página devem corresponder ao idioma e URL canônica daquela entrada. `sameAs` deve apontar apenas para perfis oficiais da pessoa. Use `knowsAbout`, `jobTitle`, `worksFor`, `alumniOf` e localização somente quando os valores também estiverem coerentes com conteúdo publicável.

JSON válido é necessário, mas não valida elegibilidade para recursos de busca. Depois do deploy, valide em [Rich Results Test](https://search.google.com/test/rich-results) e [Schema Markup Validator](https://validator.schema.org/). A presença de schema não garante rich result ou melhor posição.

## Referências oficiais

- [URLs localizadas e `hreflang` — Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [Canonicals — Google Search Central](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Construção de sitemap — Google Search Central](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [SEO para JavaScript — Google Search Central](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Guia para recursos de IA na Busca — Google Search Central](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
