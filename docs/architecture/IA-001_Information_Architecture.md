# IA-001: Information Architecture

## Status

Rascunho

## Contexto

O NAR-001 ([[NAR-001_Narrative_Architecture.md]]) definiu **o que** comunicar e **em que ordem** (jornada cognitiva de 5 etapas, mensagem por página). Este documento resolve a pergunta seguinte, que o NAR-001 explicitamente deixou fora de escopo:

> **Como o conhecimento é organizado para que o visitante descubra progressivamente a visão da Cyborg?**

Este não é um documento de sitemap. Sitemap é a saída; público, pergunta e taxonomia são a entrada.

## 1. Objetivos

- Traduzir a jornada cognitiva do NAR-001 em uma estrutura de navegação concreta, sem perder a lógica "empresa → problema → filosofia → tecnologia → produto".
- Servir públicos com necessidades de informação muito diferentes (de um investidor a um contribuidor open source) sem duplicar conteúdo nem forçar todos por um único caminho linear.
- Separar navegação institucional (orientada a valor, para quem chega sem contexto) de navegação técnica (orientada a conhecimento, para quem já quer profundidade) — decisão já levantada em conversas anteriores e formalizada aqui.
- Definir a taxonomia que qualquer página ou documento novo deve respeitar antes de ser publicado.

## 2. Públicos

| Público | O que já sabe ao chegar | O que busca |
| --- | --- | --- |
| Desenvolvedor | Pouco ou nada sobre a Cyborg | Entender a arquitetura técnica e se a stack/qualidade de engenharia é séria |
| CTO / decisor técnico | Talvez já ouviu falar do produto | Avaliar solidez arquitetural antes de considerar parceria ou adoção |
| Investidor | Vem de indicação, pitch ou deck | Validar se existe tecnologia proprietária defensável, não apenas um produto |
| Pesquisador | Interesse em método, não em produto | Verificar rigor científico e evidências, não promessas |
| Cliente corporativo | Busca uma solução para um problema concreto | Entender aplicação prática, confiabilidade e suporte institucional |
| Comunidade open source | Pode chegar via GitHub, não via o site | Entender o que pode ser estudado, reaproveitado ou contribuído |
| Enterprise Partner | Avalia tecnologias para integrar ao próprio ecossistema, não para comprar um produto de varejo | Entender se e como o OCE pode ser integrado — relevante desde já pelo caráter multi-domínio do OCE ([[../foundation/FG-001_Operational_Context_Engine.md]]) |

_A validar: esta lista foi derivada do que já apareceu nesta conversa. Se a Cyborg tiver pesquisa de público real (entrevistas, personas validadas), ela deve substituir esta tabela._

## 3. Perguntas por Público

| Público | Pergunta central |
| --- | --- |
| Desenvolvedor | Existe arquitetura sólida, ou é só um site institucional? |
| CTO | Existe arquitetura sólida o suficiente para uma decisão de adoção/parceria? |
| Investidor | Existe tecnologia proprietária, ou o valor está só no produto de trading? |
| Pesquisador | Existe metodologia científica, ou é discurso? |
| Cliente corporativo | Essa tecnologia resolve meu problema, e essa empresa é confiável para uma relação de longo prazo? |
| Comunidade open source | O que aqui é aberto, documentado e reutilizável? |
| Enterprise Partner | Como essa tecnologia pode ser integrada ao meu ecossistema? |

Cada página do site (tabela de mensagem por página do NAR-001) deve poder ser mapeada a pelo menos uma dessas perguntas — se uma página não responde a nenhuma, ela não tem público definido e não deveria existir ainda.

## 4. Mapa de Descoberta

Sequência de profundidade crescente, não sequência obrigatória de cliques — cada público entra por um ponto diferente, mas a profundidade segue esta ordem:

```text
Home
  ↓
Company
  ↓
Technology
  ↓
Platform
  ↓
Research
  ↓
Documentation
```

O visitante conhece a empresa antes da tecnologia, e a tecnologia antes de sua materialização em produto (Platform) — espelhando a ordem empresa → tecnologia → produto do NAR-001 (seção "Princípio de inversão"). "Research" vem depois de "Platform" porque, uma vez que o produto já foi entendido, a evidência científica que o sustenta é o próximo nível de profundidade natural.

Isso não substitui a jornada cognitiva do NAR-001 (que é sobre mensagem); é sobre em que nível de detalhe cada camada de conteúdo vive. "Documentation" é o ponto de entrada para quem quer ir além do que qualquer página institucional resume.

## 5. Estrutura de Navegação

Duas camadas, conforme já discutido: a navegação principal comunica valor rapidamente; a navegação técnica preserva o rigor documental sem sobrecarregar quem chega pela primeira vez.

### Navegação principal (orientada ao visitante)

```text
Company
Technology
Platform
Research
Documentation
```

A ordem comunica hierarquia institucional — empresa antes de tecnologia, tecnologia antes de produto — e não apenas uma lista de seções. "Home" não aparece como item de menu (é o próprio ponto de entrada, não um destino de navegação).

### Navegação técnica (dentro de Documentation)

```text
Foundation
Architecture
Research Papers
ADRs
Specifications
Roadmap
EBOS
```

**Mapeamento com as rotas já implementadas hoje** (`src/app/*`): `manifesto` e `contato` não aparecem explicitamente em nenhuma das duas listas acima — precisam de uma decisão:

- `Manifesto` → provável entrada em "Company" (é a declaração de intenção da empresa, não tecnologia).
- `Contato` → normalmente fica fora do menu principal, acessível por CTA persistente (rodapé/header), não como item de navegação de conteúdo.

_A validar: confirmar esse mapeamento antes de qualquer mudança em `src/components/layout/header.tsx` — este documento não altera código, apenas define a estrutura-alvo._

## 6. Taxonomia

Taxonomia de **conteúdo do site** (o que o visitante navega) — distinta da taxonomia de **documentação interna** (`docs/foundation`, `docs/research`, `docs/architecture`, `docs/brand`, `docs/visual`, `docs/adr`, `docs/specifications`, `docs/roadmap`), que já está resolvida pelos domínios nomeados do CEF-DOC-TYPES:

| Categoria de conteúdo | Corresponde a (docs internos) | Página(s) do site hoje |
| --- | --- | --- |
| Company | `foundation` (parcial) | Manifesto |
| Technology | `architecture`, `foundation/FG-*` | Architecture |
| Research | `research` | Research |
| Platform | `specifications` (futuro) | — (ainda não existe página dedicada) |
| Roadmap | `roadmap` | Roadmap |
| Documentation | todas as pastas de `docs/` | Foundation, Architecture, Research, Roadmap (expostas como leitura pública) |
| Blog | — (editorial, não arquitetural) | Blog |

A regra geral: **nenhuma categoria de conteúdo do site deve existir sem uma pasta de origem correspondente em `docs/`** — isso garante que o site nunca afirme algo que a documentação interna não sustente (consistente com o invariante narrativo "toda afirmação deve ser sustentada por documentação rastreável").

Esta tabela define apenas a taxonomia de **primeiro nível** (categoria ↔ pasta ↔ página). Tags, subcategorias, metadados, relacionamentos entre conteúdos (cross-links) e busca — necessários assim que o Blog e o Research crescerem além de uma página estática — são responsabilidade de um documento dedicado: **CTA-001 (Content Architecture)**, ver [[CTA-001_Content_Architecture.md]].

## 7. Content Ownership

Quem é responsável por manter cada área do conhecimento atualizada — evita que uma página fique desatualizada por falta de dono:

| Área | Responsável | Fonte de verdade |
| --- | --- | --- |
| Foundation | Engineering | `docs/foundation/` |
| Architecture / Technology | Architecture | `docs/architecture/` |
| Research | Research | `docs/research/` |
| Roadmap | Product | `docs/roadmap/` |
| Blog | Engineering + Marketing | — (editorial) |
| EBOS / Brand | Brand/Marketing | `docs/brand/` |
| Documentation (geral) | Engineering | `docs/README.md` |

_A validar: esta tabela assume papéis (Engineering, Research, Product, Marketing, Architecture) que ainda não foram confirmados como a estrutura real de times da Cyborg. Substituir pelos nomes/times reais antes de tratar esta seção como definitiva — é governança, não arquitetura, e por isso depende de quem realmente existe na organização._

## Fora de escopo

- Wireframes, fluxos de interação e progressive disclosure — tratados em **UXA-001**.
- Identidade visual do menu (cores, tipografia, ícones) — tratada em **VIS-001** e **DS-001**.
- Implementação do menu em código (`header.tsx`, `footer.tsx`) — não alterada por este documento.

## Decisões derivadas

_Preencher à medida que este documento gerar mudanças concretas em código de navegação ou em novas páginas. Pendências conhecidas: decisão sobre Manifesto/Contato no menu (seção 5); criação de uma página "Platform" se a categoria de conteúdo homônima for aprovada (seção 6)._

## Referências

- [[NAR-001_Narrative_Architecture.md]]
- [[../foundation/CEF-DOC-TYPES.md]]
- [[../foundation/FS-005_Cyborg_Technology.md]]
- [[CTA-001_Content_Architecture.md]] — taxonomia de segundo nível (tags, metadados, cross-links, busca)
