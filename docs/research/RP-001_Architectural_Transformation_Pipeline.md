# RP-001: Architectural Transformation Pipeline

## Status

Hipótese de pesquisa — não é norma, não é Foundation, não deve ser tratado como padrão do CEF. Ver seção "Condição de promoção" antes de referenciar este documento como se fosse prescritivo.

**Primeiro ciclo de validação empírica concluído** (ACR-001 a ACR-005, 5 de 5 artefatos planejados). Nenhuma das três condições de promoção ao CEF foi satisfeita — este documento permanece hipótese. Nenhuma correção de código foi feita a partir dos achados; os ACRs são diagnósticos, não implementações. Relatório consolidado do ciclo: [[RP-001-CYCLE-01_First_Empirical_Validation_Report.md]].

## Contexto

Durante a construção do website do Cyborg Snayper Universal, a documentação evoluiu de artefatos isolados (README, EBOS) para uma sequência encadeada de documentos, cada um consumindo o anterior como entrada e produzindo contratos explícitos para o seguinte:

```text
Foundation (FS-005, FG-001)
        ↓
NAR-001  Narrative Architecture
        ↓
IA-001   Information Architecture
        ↓
CTA-001  Content Architecture
        ↓
UXA-001  User Experience Architecture
        ↓
VIS-001  Visual Architecture
        ↓
DS-001   Design System
        ↓
Implementation
```

Essa sequência não foi planejada de antemão como metodologia — ela emergiu documento a documento, à medida que cada novo documento identificava uma pergunta que o anterior explicitamente deixava "fora de escopo". Este registro existe para nomear o padrão observado, antes que ele seja esquecido ou reinventado de forma inconsistente em um próximo projeto.

## Hipótese

> Comunicação institucional, organização de conhecimento, experiência e linguagem visual podem ser tratadas como uma **pipeline de transformação de conhecimento**, análoga a uma pipeline de compilação: cada estágio recebe uma representação e produz uma representação mais concreta, sem que estágios adjacentes pulem etapas ou dupliquem decisões.

Analogia (apenas ilustrativa, não uma correspondência técnica exata):

```text
Pipeline de compilação          Pipeline arquitetural observado
──────────────────────          ────────────────────────────────
Source Code                     Foundation (visão, tecnologia)
      ↓                                ↓
AST                              Narrative (o que comunicar)
      ↓                                ↓
IR                               Information + Content (como organizar)
      ↓                                ↓
Optimization                    Experience (como percorrer)
      ↓                                ↓
Machine Code                    Visual + Design System (como materializar)
```

## Observações que sustentam a hipótese (evidência deste projeto)

1. **Cada documento define explicitamente o que está "fora de escopo"** e aponta para o documento seguinte como responsável — isso não foi imposto por template, aconteceu de forma consistente em NAR-001, IA-001, CTA-001, UXA-001 e VIS-001.
2. **Nenhum documento posterior reabriu uma decisão do anterior.** VIS-001 não redefiniu jornada (UXA-001) nem taxonomia (IA-001); apenas consumiu.
3. **Documentos posteriores puderam ser auditados por rastreabilidade**, não por autoridade — VIS-001 foi construído explicitamente como consolidação (Matriz de Rastreabilidade) de decisões já aceitas em documentos de marca (BD-001, BA-001, BP-001, BV-001, BI-001) e design (DS-001), em vez de introduzir princípios novos.
4. **Pontos "a validar" concentraram-se nos extremos da cadeia** (Foundation: fatos institucionais reais; Implementação: decisões técnicas concretas), não no meio — sugerindo que o meio da pipeline (Narrative → Information → Content → Experience → Visual) é onde a estrutura, e não o conteúdo factual, faz o trabalho pesado.

## Evidência empírica (ACR-001 a ACR-005 — primeiro ciclo completo)

Cinco Architecture Conformance Reviews ([[../architecture/ACR-001_Home_Hero.md]], [[../architecture/ACR-002_Header_Navigation.md]], [[../architecture/ACR-003_Foundation_Section.md]], [[../architecture/ACR-004_Footer.md]], [[../architecture/ACR-005_Architecture_Page.md]]) auditaram artefatos reais da implementação contra a cadeia acima, sem alterar código. Resultado agregado:

| ACR | Foundation | NAR | IA | CTA | UXA | VIS | DS | Brand |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 001 Home Hero | Lacuna | Desvio | Desvio | N/A | Desvio | Conforme | Lacuna | Conforme (ressalva) |
| 002 Header/Nav | Lacuna | Conforme | Desvio | N/A | Lacuna | Conforme | Conforme | Conforme |
| 003 Foundation | Lacuna | Desvio | Desvio | N/A | Lacuna | Conforme | Conforme | Lacuna |
| 004 Footer | Lacuna | Desvio | Desvio | N/A | N/A | Conforme | Lacuna | Conforme (ressalva) |
| 005 Architecture | Lacuna | Desvio | Desvio | N/A | Lacuna | Conforme | Conforme | Lacuna |

**Totais (5 artefatos, 40 avaliações, 5 N/A):** 10 Desvios, 12 Lacunas, 13 Conformidades. Narrativa e Organização (IA) concentram os desvios (4/5 cada); Linguagem Visual está em conformidade em 5/5; Componentes em conformidade em 3/5, com as duas lacunas concentradas em Hero e Footer — nunca nas páginas de conteúdo.

Leituras que essa evidência permite, com o cuidado de serem respostas **parciais** (N=1 projeto, 5 artefatos):

| Hipótese | Evidência |
| --- | --- |
| As disciplinas são distintas (não redundantes)? | **Sim** — nenhum par de ACRs produziu o mesmo diagnóstico pela mesma razão. |
| A pipeline detecta desvios? | **Sim** — 10 registrados em 5 artefatos. |
| A pipeline identifica lacunas (sem confundir com desvio)? | **Sim** — 12 registradas, nenhuma reclassificada como desvio para "parecer pior". |
| A pipeline identifica causas raiz? | **Sim** — todo Desvio/Lacuna tem causa classificada (regra 7, CEF-DOC-TYPES). |
| A pipeline identifica propagação (uma causa, múltiplos sintomas)? | **Sim, primeira evidência** — ver "Propagation Analysis" abaixo. |
| A pipeline já está validada como metodologia geral? | **Ainda não** — ver "Limitações". |

### Propagation Analysis

Nem todo Desvio/Lacuna é um problema independente. Alguns compartilham uma única origem de implementação — corrigir a origem resolve múltiplos registros de uma vez. Rastreado a partir do ACR-004:

| Evidência | Origem (artefato de implementação) | Afeta | ACRs |
| --- | --- | --- | --- |
| EV-001 | `siteConfig.description` (`src/lib/constants.ts`) — abre com produto+domínio, viola Princípio de Inversão do NAR-001 | Hero (texto próprio, mesma redação), Footer (usa a constante diretamente) | ACR-001, ACR-004 |
| EV-002 | `navItems` (`src/lib/constants.ts`) — lista plana, sem agrupamento Company/Technology/Platform/Documentation | Header, Footer (coluna "Navegação") | ACR-002, ACR-004 |
| EV-003 | Definição pré-NAR-001 de "Foundation" = pilares de marca | Página Foundation | ACR-003 |
| EV-004 | Definição pré-NAR-001 de "Architecture" = documentação técnica (ADRs/diagramas) | Página Architecture | ACR-005 |

Implicação prática: das 5 páginas/componentes auditados, os desvios de Narrativa e Organização derivam de **apenas 4 pontos de origem** (2 constantes compartilhadas + 2 definições conceituais desatualizadas), não de 8 problemas independentes. Isso muda a estimativa de esforço de correção — é uma análise de impacto arquitetural, não uma lista de retrabalho por página.

- **Aparecem achados que uma inspeção de código convencional não encontraria?** Sim — os dois casos de deriva semântica (EV-003, EV-004) são o exemplo mais forte: o código está "correto" segundo uma definição de arquitetura que já não existe.
- **Existe controle positivo, não só falhas?** Sim — reuso correto de `Card`/`Badge` (ACR-003, ACR-005), `Separator`/`Button` (ACR-002), indicando que a lacuna de componentização do ACR-001/ACR-004 é pontual, não sistêmica.

## Threats to Validity

### Semantic Drift (deriva semântica arquitetural)

O ACR-003 revelou, e o ACR-005 confirmou como **padrão recorrente (2 de 5 artefatos)**, algo que não se encaixa nas quatro categorias de causa do CEF-DOC-TYPES (Implementação / Arquitetura / Governança / Evolução) da forma como as demais evidências se encaixaram: a página `/foundation` do site implementa fielmente os "pilares de marca" (Brand DNA, Brand Principles, Brand Archetypes, Brand Voice, Visual Identity, Design System) — mas esse já não é o significado de "Foundation" na arquitetura atual (`docs/foundation/` = FS-005/FG-001; os pilares de marca migraram para `docs/brand/` e `docs/visual/`). O ACR-005 encontrou o mesmo fenômeno na página `/architecture`: concebida como documentação técnica interna (ADRs, diagramas de sistema), enquanto o NAR-001 define seu propósito como visão conceitual da tecnologia para um visitante externo.

Ambos os casos compartilham a mesma assinatura: **o nome da rota já existia antes de o NAR-001 definir o que aquele nome deveria significar para o visitante**, e ninguém revisitou a implementação quando a definição mudou.

> Semantic Drift emerged in multiple independent artifacts and should be considered a recurring architectural phenomenon in future validation cycles.

A implementação não está incorreta em relação a nenhuma arquitetura — ela é fiel a uma versão da arquitetura que deixou de existir:

```text
Foundation (definição v0, implícita quando a página foi escrita)
        ↓
Brand DNA, Brand Voice, Brand Archetypes, Design System
        ↓
implementação coerente com essa definição
```

```text
Foundation (definição v1, após FS-005/FG-001 e a separação brand/visual)
        ↓
"Foundation" agora significa fundamentos institucionais da empresa/tecnologia
        ↓
a mesma implementação deixa de estar alinhada — sem que nenhuma linha de código tenha mudado
```

Isso é uma ameaça distinta a qualquer avaliação de conformidade: **um Desvio pode existir não porque a implementação ignorou a arquitetura, mas porque a arquitetura mudou de significado depois que a implementação foi escrita.** Tratar isso como "erro de desenvolvedor" (a leitura ingênua de qualquer "Desvio") seria uma atribuição de causa incorreta.

Por ora, este documento **não propõe uma quinta categoria formal de causa** — duas ocorrências, ambas dentro do mesmo projeto, ainda são poucas para justificar uma mudança na taxonomia do CEF-DOC-TYPES, mesmo sendo 2 de 5 artefatos auditados (40%). Registra-se aqui como um **padrão observado a monitorar de perto**: se aparecer novamente em futuros ACRs deste projeto ou em replicações externas, a categoria "Arquitetura" deve ser desdobrada em `Arquitetura — Insuficiente` vs. `Arquitetura — Deriva Semântica`.

### Outras ameaças já conhecidas

- Ver "Limitações desta observação" abaixo — permanecem válidas e não são substituídas por esta seção.

## Limitações desta observação

- **N = 1 projeto.** Toda a evidência acima vem de um único caso (o website do Cyborg Snayper Universal). Não há replicação em outro produto da Cyborg (ex.: um eventual portal da EcoSeg ou do ALIADO) nem em um contexto fora da Cyborg.
- **Não houve controle.** Não existe um projeto comparável que tenha seguido outra ordem para comparação — a hipótese pode estar descrevendo uma racionalização posterior de decisões que teriam funcionado de qualquer forma.
- **O autor da sequência e o avaliador da sequência não são independentes** (mesmas partes envolvidas na criação e na revisão) — vieses de confirmação não podem ser descartados.

## Condição de promoção ao CEF

Este documento **não deve** ser citado como padrão institucional. Ele se qualifica para uma proposta de promoção a um documento CEF formal (ex.: um `FS` ou um novo prefixo metodológico) somente quando:

1. A mesma cadeia (ou uma variação documentada) for aplicada em pelo menos um segundo projeto real da Cyborg, do início ao fim.
2. Houver registro de onde a cadeia precisou ser adaptada — se ela se aplica sem alteração a um domínio diferente, isso é evidência mais forte do que uma reaplicação idêntica.
3. Existir avaliação de pelo menos uma pessoa que não participou da criação da cadeia original.

Até que essas três condições sejam satisfeitas, este documento permanece em `research/` como hipótese, não em `foundation/` como princípio.

## Próximo passo: RP-002 (réplica)

O critério 1 acima só pode ser satisfeito por um **RP-002 — Réplica da Architectural Transformation Pipeline em um segundo projeto real da Cyborg**. Esse documento não existe ainda porque não há, até o momento, um segundo projeto real ao qual aplicá-lo — criá-lo agora seria um esqueleto vazio, o mesmo risco de institucionalização prematura que este documento evita desde sua criação.

Quando um segundo projeto existir, o RP-002 deve verificar especificamente se os dois fenômenos mais fortes deste ciclo se repetem: **Propagation Analysis** (poucos pontos de origem explicando muitos desvios) e **Semantic Drift** (implementação fiel a uma definição de arquitetura já substituída). Se ambos reaparecerem de forma independente, a hipótese ganha evidência substancialmente mais forte do que a de um único projeto; se não reaparecerem, isso também é resultado — pode indicar que são fenômenos específicos deste projeto, não da metodologia em si.

Somente após o RP-002 (e as condições 2 e 3 acima) faz sentido considerar um documento prescritivo (`MS-XXX — Architectural Transformation Pipeline Standard`, ou um `FG` correspondente no CEF) — e mesmo esse prefixo (`MS`) ainda não está registrado no CEF-DOC-TYPES, o que seria o primeiro passo formal, não este documento.

## Fora de escopo

- Definir a cadeia como processo obrigatório para qualquer novo projeto da Cyborg — isso seria uma decisão de Foundation/CEF, prematura enquanto a hipótese não foi testada.
- Detalhar o conteúdo de cada disciplina (NAR, IA, CTA, UXA, VIS) — já documentado nos respectivos documentos em `architecture/`.

## Referências

- [[../architecture/NAR-001_Narrative_Architecture.md]]
- [[../architecture/IA-001_Information_Architecture.md]]
- [[../architecture/CTA-001_Content_Architecture.md]]
- [[../architecture/UXA-001_UX_Architecture.md]]
- [[../architecture/VIS-001_Visual_Architecture.md]]
- [[../architecture/ACR-001_Home_Hero.md]]
- [[../architecture/ACR-002_Header_Navigation.md]]
- [[../architecture/ACR-003_Foundation_Section.md]]
- [[../architecture/ACR-004_Footer.md]]
- [[../architecture/ACR-005_Architecture_Page.md]]
- [[../foundation/CEF-DOC-TYPES.md]]
