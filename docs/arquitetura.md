# Arquitetura — Visão Resumida

O GTP é uma aplicação web SPA com renderização híbrida (SSR + CSR), apoiada por um backend gerenciado responsável por banco de dados relacional, autenticação e armazenamento de arquivos.

## Camadas

1. **Apresentação (Cliente)** — Aplicação React 19 com roteamento por arquivos (TanStack Router) e gerenciamento de cache de dados via TanStack Query. Estilização com Tailwind e componentes baseados em Radix/shadcn.
2. **Servidor de Aplicação (SSR)** — TanStack Start sobre Vite; responsável pela renderização inicial das páginas públicas e pelo bootstrap da SPA.
3. **Backend Gerenciado** — Banco de dados PostgreSQL com Row Level Security, serviço de autenticação e armazenamento de objetos para fotos, logos e anexos.
4. **Verificação Pública** — Páginas públicas (sem autenticação) consultam exclusivamente endpoints de leitura projetados para expor somente dados não sensíveis.

## Princípios

- Separação entre rotas **públicas** e **autenticadas** (gate de layout).
- Tipagem ponta-a-ponta com TypeScript.
- Estado de servidor isolado em queries (cache + revalidação) em vez de `useEffect`.
- Componentização orientada a primitivas acessíveis.
- Segurança em camadas: autenticação no cliente, autorização no banco (RLS) e projeção mínima nas leituras públicas.

## Diagrama

Veja [`diagrams/arquitetura.md`](diagrams/arquitetura.md).
