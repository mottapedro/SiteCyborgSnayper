# Documentação — Cyborg Snayper Universal

Estrutura organizada por **domínio arquitetural**, não por ordem cronológica ou tipo de arquivo (Architecture Baseline v1). Princípio: **cada documento responde a uma única pergunta arquitetural; nenhum documento responde à pergunta de outro.**

```text
Foundation → Research → Architecture → Brand → Visual → (Web) → Implementation
```

| Pasta | Pergunta que o domínio responde |
| --- | --- |
| [foundation/](foundation/) | Quais são os fundamentos institucionais? |
| [research/](research/) | Quais hipóteses estamos investigando? |
| [architecture/](architecture/) | O que comunicar, como organizar e como o usuário percorre? (NAR, IA, CTA, UXA, VIS) |
| [brand/](brand/) | Quem somos, como a marca é estruturada, como falamos, como nos identificamos visualmente? |
| [visual/](visual/) | Como a arquitetura visual se materializa em Design System, componentes e padrões? |
| [adr/](adr/) | Que decisões técnicas de arquitetura de software foram tomadas, e por quê? |
| [specifications/](specifications/) | Quais são as especificações funcionais e técnicas de cada feature? |
| [roadmap/](roadmap/) | Qual é a evolução planejada do projeto? |

## Por que essa organização

Cada domínio tem responsabilidade única e não reabre a pergunta de outro:

- **foundation** nunca responde UX, interface, componentes ou site — só fundamentos.
- **research** nunca cria norma, Foundation ou Standard — é onde hipóteses vivem até produzir evidência suficiente (ver [[research/RP-001_Architectural_Transformation_Pipeline.md]]).
- **architecture** responde comunicação, organização de conhecimento e experiência (NAR → IA → CTA → UXA → VIS), sem decidir identidade de marca ou implementação visual concreta.
- **brand** permanece independente de implementação — identidade que vale mesmo se a tecnologia ou a interface mudarem.
- **visual** materializa o que `architecture/VIS-001` e `architecture/UXA-001` definiram, sem redecidir jornada, narrativa ou identidade.
- **adr**, **specifications** e **roadmap** cobrem decisões técnicas, especificações e evolução — hoje organizados à parte dos seis domínios acima; a expectativa é que, quando houver massa crítica, migrem para um domínio `governance/` dedicado (não criado ainda — ver Decisões Derivadas do RP-001).

Esta estrutura é a mesma descrita conceitualmente no [[research/RP-001_Architectural_Transformation_Pipeline.md]]: cada camada transforma o conhecimento recebido da anterior sem assumir responsabilidades da seguinte.

## Convenção de nomenclatura

Cada domínio usa um prefixo de código próprio para os documentos internos, ex.: `FS-001` (Foundation Statement) em `foundation/`, `ADR-001` em `adr/`, `BD-001` em `brand/`, `DS-001` em `visual/`. Numeração sequencial e sem reuso, mesmo que um documento seja depreciado.

A lista oficial de prefixos (e a regra para propor novos) está em [foundation/CEF-DOC-TYPES.md](foundation/CEF-DOC-TYPES.md) — nenhum prefixo novo deve ser usado sem estar registrado ali primeiro.
