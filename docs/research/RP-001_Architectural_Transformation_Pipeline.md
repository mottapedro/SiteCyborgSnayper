# RP-001: Architectural Transformation Pipeline

## Status

Hipótese de pesquisa — não é norma, não é Foundation, não deve ser tratado como padrão do CEF. Ver seção "Condição de promoção" antes de referenciar este documento como se fosse prescritivo.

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

## Fora de escopo

- Definir a cadeia como processo obrigatório para qualquer novo projeto da Cyborg — isso seria uma decisão de Foundation/CEF, prematura enquanto a hipótese não foi testada.
- Detalhar o conteúdo de cada disciplina (NAR, IA, CTA, UXA, VIS) — já documentado nos respectivos documentos em `architecture/`.

## Referências

- [[../architecture/NAR-001_Narrative_Architecture.md]]
- [[../architecture/IA-001_Information_Architecture.md]]
- [[../architecture/CTA-001_Content_Architecture.md]]
- [[../architecture/UXA-001_UX_Architecture.md]]
- [[../architecture/VIS-001_Visual_Architecture.md]]
- [[../foundation/CEF-DOC-TYPES.md]]
