# ADR-001: Inicialização do Projeto

## Status

Aceito

## Contexto

Necessidade de criar um website institucional para o Cyborg Snayper Universal que reflita os princípios do EBOS (Enterprise Brand Operating System).

## Decisão

- **Framework:** Next.js 16 (App Router)
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS v4
- **UI Library:** shadcn/ui (Radix primitives + Tailwind)
- **Ícones:** Lucide
- **Animações:** Framer Motion
- **Package Manager:** pnpm
- **Linting:** ESLint + Prettier
- **Git Hooks:** Husky + lint-staged

## Consequências

- Setup inicial mais complexo mas maior produtividade a longo prazo
- Componentes acessíveis por padrão (Radix)
- Performance nativa do Next.js
- Facilidade de migração visual futura

---

**Data:** 2026-07-22