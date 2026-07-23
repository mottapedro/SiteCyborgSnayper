# Cyborg Snayper Universal — Website Institucional

[![Next.js](https://img.shields.io/badge/Next.js-16.2-000000?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-Proprietary-red?style=flat-square)]()

> **Plataforma cognitiva para observação, compreensão e tomada de decisão em mercados financeiros.**

---

## Sobre

Este é o website institucional do **Cyborg Snayper Universal**. Diferente de um site de marketing tradicional, este projeto é uma **implementação de referência do Enterprise Brand Operating System (EBOS)**, servindo como modelo para futuros produtos da Cyborg.

## Stack

| Tecnologia | Versão | Finalidade |
|---|---|---|
| Next.js | 16.2 | Framework React com App Router |
| React | 19 | Interface de usuário |
| TypeScript | 5 | Tipagem estática |
| Tailwind CSS | 4 | Estilização utilitária |
| shadcn/ui | — | Componentes base (Radix + Tailwind) |
| Lucide | — | Ícones |
| Framer Motion | — | Animações discretas |
| pnpm | 11 | Gerenciador de pacotes |

## Estrutura do Projeto

```
cyborg-snayper-website/
├── docs/
│   ├── 00-foundation/       # Princípios fundacionais (FS-00x)
│   ├── 01-research/         # Pesquisas de mercado, UX e conteúdo
│   ├── 02-architecture/     # Diagramas e documentação arquitetural
│   ├── 03-adr/              # Architecture Decision Records
│   ├── 04-specifications/   # Especificações funcionais e técnicas
│   ├── 05-ebos/             # Documentação EBOS (transversal)
│   └── 06-roadmap/          # Roadmap do projeto
├── public/
│   ├── images/         # Imagens estáticas
│   └── fonts/          # Fontes locais
├── src/
│   ├── app/            # Páginas (Next.js App Router)
│   ├── components/
│   │   ├── ui/         # Atoms — componentes base
│   │   ├── layout/     # Layout — header, footer, navegação
│   │   └── sections/   # Molecules → Organisms
│   ├── features/       # Componentes específicos por domínio
│   │   ├── home/
│   │   ├── manifesto/
│   │   ├── foundation/
│   │   ├── architecture/
│   │   ├── research/
│   │   ├── roadmap/
│   │   ├── blog/
│   │   └── contact/
│   ├── lib/            # Utilitários e constantes
│   ├── hooks/          # Custom hooks
│   ├── services/       # Serviços e APIs
│   ├── styles/         # Estilos globais
│   └── types/          # Tipos TypeScript globais
├── next.config.ts
├── tsconfig.json
└── package.json
```

## Como Executar

### Pré-requisitos

- Node.js 18+
- pnpm 11+

### Desenvolvimento

```bash
# Instalar dependências
pnpm install

# Iniciar servidor de desenvolvimento
pnpm dev

# Build de produção
pnpm build

# Iniciar servidor de produção
pnpm start
```

### Lint e Formatação

```bash
# Lint
pnpm lint

# Formatação
pnpm format
```

## Como Adicionar uma Página

1. Crie o arquivo em `src/app/nova-rota/page.tsx`
2. Adicione metadados exportando `metadata`
3. Adicione o link em `src/lib/constants.ts` (navItems)
4. Se necessário, crie componentes específicos em `src/features/nova-rota/`

## Como Adicionar um Componente

1. **Atom:** Adicione em `src/components/ui/`
2. **Molecule/Organism:** Adicione em `src/components/sections/`
3. **Feature:** Adicione em `src/features/{feature}/`
4. Exporte pelo barrel file index.ts

## EBOS — Enterprise Brand Operating System

Este projeto segue o **EBOS**, um sistema operacional de marca empresarial que padroniza a criação e evolução de produtos digitais.

### Documentação EBOS

- [BD-001: Brand DNA](docs/ebos/BD-001-Brand-DNA.md)
- [BP-001: Brand Principles](docs/ebos/BP-001-Brand-Principles.md)
- [BA-001: Brand Archetypes](docs/ebos/BA-001-Brand-Archetypes.md)
- [BV-001: Brand Voice](docs/ebos/BV-001-Brand-Voice.md)
- [BI-001: Visual Identity](docs/ebos/BI-001-Visual-Identity.md)
- [DS-001: Design System](docs/ebos/DS-001-Design-System.md)

### ADRs (Architecture Decision Records)

- [ADR-001: Inicialização do Projeto](docs/adr/ADR-001-Project-Initialization.md)

## Princípios Arquiteturais

1. **Domain-Driven Structure:** Organização por domínio de negócio
2. **Componentização:** Componentes reutilizáveis e desacoplados
3. **Separation of Concerns:** Lógica separada da apresentação
4. **Accessibility First:** WCAG 2.1 AA
5. **Performance:** Alto desempenho no Lighthouse
6. **SEO Ready:** Metadata, OG, Schema.org, sitemap

## Futuras Evoluções

- Sistema de documentação interativo
- Portal de pesquisas
- Visualização de ADRs
- Roadmap interativo
- Dashboard institucional
- Integração com IA
- Área privada
- Portal do investidor

## Licença

Direitos reservados — Cyborg Snayper Universal

---

*Primeira implementação de referência do EBOS*