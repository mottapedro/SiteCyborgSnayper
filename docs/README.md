# Documentação — Cyborg Snayper Universal

Estrutura numerada como fluxo de engenharia: da fundação (por quê) à arquitetura (como), da arquitetura às decisões e especificações que ela gera, até o roadmap de execução.

```text
Foundation → Research → Architecture → ADR → Specifications → Roadmap
```

| Pasta | Propósito |
| --- | --- |
| [00-foundation/](00-foundation/) | Princípios fundacionais — missão, valores, teses centrais (FS-00x) |
| [01-research/](01-research/) | Pesquisas de mercado, UX e conteúdo que embasam decisões |
| [02-architecture/](02-architecture/) | Diagramas e documentação da arquitetura técnica |
| [03-adr/](03-adr/) | Architecture Decision Records — decisões que a arquitetura gera |
| [04-specifications/](04-specifications/) | Especificações funcionais e técnicas de features |
| [05-ebos/](05-ebos/) | Enterprise Brand Operating System — transversal a todas as camadas acima |
| [06-roadmap/](06-roadmap/) | Roadmap do projeto — marcos entregues e planejados |

## Por que a ordem é essa

Arquitetura gera especificações, não o contrário — por isso `02-architecture` e `03-adr` vêm antes de `04-specifications`. O EBOS fica fora dessa cadeia linear (`05-ebos`) porque não é uma etapa do fluxo de engenharia: ele permeia foundation, research, architecture e specifications ao mesmo tempo.

## Convenção de nomenclatura

Cada categoria usa um prefixo de código próprio para os documentos internos, ex.: `FS-001` (Foundation Statement) em `00-foundation/`, `ADR-001` em `03-adr/`, `BD-001` em `05-ebos/`. Numeração sequencial e sem reuso, mesmo que um documento seja depreciado.
