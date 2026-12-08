# ADR 0001: React e Vite para o portfólio

- **Status:** aceito
- **Data:** 2026-12-08

## Contexto

A pesquisa referencial recomendou Astro para um portfólio editorial estático. O requisito do projeto define React, TypeScript, Vite, Framer Motion e CSS Modules. A interface também inclui versões em dois idiomas, tema claro/escuro e transições.

## Decisão

Construir o portfólio como uma aplicação React com TypeScript e Vite, usando Framer Motion para transições e CSS Modules para estilos de componentes.

## Consequências

- A implementação segue a stack explicitamente escolhida para o projeto.
- Componentes reutilizáveis dão suporte à apresentação dos estudos de caso, experiência e competências.
- O site entrega JavaScript no cliente; manter as interações e animações proporcionais ao conteúdo.
- Os textos dos dois idiomas e os temas permanecem parte da aplicação, sem depender de um serviço externo.
