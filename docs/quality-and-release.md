# Qualidade e publicação

## Ciclo local

Os comandos oficiais do projeto estão definidos em `package.json`:

```sh
npm install
npm run dev
npm run build
npm run ci
npm run preview
```

`npm run build` executa `tsc -b` e constrói o site. Confirme que a saída contém `dist/index.html`, `dist/en/index.html`, `dist/robots.txt` e `dist/sitemap.xml`. `npm run ci` executa o Biome; avalie avisos em contexto e concentre correções nos arquivos alterados, sem reformatar grandes áreas alheias à tarefa.

Não há script de testes automatizados no `package.json`. Não relate uma suíte de testes como executada sem que ela exista. Para alterações de rota, abra diretamente `/` e `/en/` no preview; teste também o seletor de idioma, o tema e as âncoras que foram afetadas.

## Verificação SEO local

- Compare o `lang`, title, description, canonical, `hreflang`, Open Graph, Twitter e `inLanguage` entre os dois HTMLs.
- Faça parse do JSON-LD de cada entrada e confirme que `ProfilePage.url` corresponde à canonical daquela entrada.
- Faça parse do XML do sitemap e confirme que as URLs e alternates coincidem com as páginas publicadas.
- Confirme que `robots.txt` permite rastreamento e aponta para o sitemap correto.
- Em alterações de estilo ou interação, confira viewport móvel, teclado, preferências de movimento reduzido e console do navegador.

## Publicação

O projeto publica pela integração Git do Vercel conectada ao repositório GitHub. Quando a tarefa pedir publicação:

1. Faça commits pequenos, cada um com um assunto coerente.
2. Envie para `main` somente quando essa for a branch de publicação solicitada.
3. Consulte o deploy correspondente ao SHA enviado; não confunda um preview ou um deploy anterior com o atual.
4. Confirme estado `READY` e presença do alias de produção `lucas-bezerra-dos-santos-portifolio.vercel.app`.
5. Se falhar, leia os eventos de build, corrija a causa, crie um commit corretivo pequeno, envie novamente e confirme o novo SHA.
6. Só informe publicação concluída depois que o deploy de produção estiver `READY` e associado ao domínio.

## Serviços externos

O repositório não guarda configuração nem credenciais para Search Console, Bing Webmaster Tools, GA4, IndexNow ou PageSpeed Insights. Agentes podem preparar arquivos e instruções, mas devem distinguir claramente alterações locais de verificações/configurações realizadas nos painéis externos.

Após uma atualização importante, envie o sitemap em Search Console e Bing Webmaster Tools, inspecione as duas URLs e rode PageSpeed Insights. IndexNow exige chave hospedada no domínio e é opcional para este site estático; submissão não garante indexação.
