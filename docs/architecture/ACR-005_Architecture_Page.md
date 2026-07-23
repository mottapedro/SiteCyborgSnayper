# ACR-005: Architecture Page — Architecture Conformance Review

## Status

Concluído — quinta e última revisão do primeiro ciclo de validação.

## Artefato auditado

`src/app/architecture/page.tsx` (íntegro, 29 linhas).

## Resultado por dimensão

| Dimensão | Origem | Resultado | Causa | Evidência |
| --- | --- | --- | --- | --- |
| Fundação institucional | FS-005 / FG-001 | **Lacuna** | Evolução | Nenhuma menção a OCE/FG-001, mas ambos ainda não institucionalizados — mesma justificativa dos ACRs anteriores. Nota: esta é, das cinco páginas auditadas, a que mais diretamente deveria hospedar a explicação do OCE quando FG-001 for aceito. |
| Narrativa | NAR-001 | **Desvio** | Arquitetura (Semantic Drift) | NAR-001 define a mensagem desta página como "visão conceitual da tecnologia... nível conceitual, não implementação de código". O placeholder atual declara o oposto: `"Decisões arquiteturais, ADRs e diagramas do sistema"` / `"[Conteúdo de arquitetura será inserido aqui.]"` — isto é, a página foi concebida como documentação técnica interna (ADRs, diagramas de sistema), não como a narrativa conceitual da tecnologia para um visitante externo. **Esta é a segunda ocorrência de deriva semântica** (a primeira foi o ACR-003): a página "Architecture" existia com um significado ("arquitetura de software") antes de o NAR-001 redefinir o que esta rota deveria comunicar ("arquitetura da tecnologia, em nível conceitual, para investidor/CTO/pesquisador"). |
| Organização | IA-001 | **Desvio** | Implementação | Página não possui nenhum link de saída — nem CTA para Research (definido em NAR-001), nem qualquer elemento de navegação interna. É um beco sem saída na jornada, o que também contraria o Mapa de Descoberta do IA-001 (Technology → Platform → Research). |
| Conteúdo | CTA-001 | **N/A** | — | Página estática única, não item de conteúdo multi-instância. |
| Jornada | UXA-001 | **Lacuna** | Evolução | Conteúdo é `[Placeholder]` — não há texto substantivo para avaliar a Camada 1 definida em UXA-001 §2. Risco identificado: se o conteúdo futuro seguir a moldura atual do placeholder (ADRs/diagramas de sistema) em vez da moldura do NAR-001 (visão conceitual), o mesmo desvio de Narrativa se repete na camada de UX. Fica registrado como risco herdado, não como desvio automático. |
| Linguagem Visual | VIS-001 | **Conformidade** | — | `Badge variant="outline"`, tipografia neutra, nenhum elemento visual em conflito com VIS-001 §2. |
| Componentes | DS-001 | **Conformidade** | — | `Badge` reutilizado corretamente, mesmo padrão do ACR-003 (Foundation). Terceiro caso de conformidade plena de componentização (junto com ACR-002 e ACR-003), reforçando que a lacuna do ACR-001 é pontual. |
| Identidade | BD-001/BA-001/BP-001/BV-001/BI-001 | **Lacuna** | Evolução | Conteúdo integralmente placeholder — sem texto para avaliar tom ou substância. |

## Matriz-resumo (ciclo completo)

| Artefato | Foundation | NAR | IA | CTA | UXA | VIS | DS | Brand | Resultado geral |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Home Hero (ACR-001) | Lacuna | Desvio | Desvio | N/A | Desvio | Conforme | Lacuna | Conforme (ressalva) | Não conforme — 3 desvios |
| Header / Navigation (ACR-002) | Lacuna | Conforme | Desvio | N/A | Lacuna | Conforme | Conforme | Conforme | Não conforme — 1 desvio |
| Foundation Section (ACR-003) | Lacuna | Desvio | Desvio | N/A | Lacuna | Conforme | Conforme | Lacuna | Não conforme — 2 desvios |
| Footer (ACR-004) | Lacuna | Desvio | Desvio | N/A | N/A | Conforme | Lacuna | Conforme (ressalva) | Não conforme — 2 desvios |
| Architecture Page (ACR-005) | Lacuna | Desvio | Desvio | N/A | Lacuna | Conforme | Conforme | Lacuna | Não conforme — 2 desvios |

**Totais do ciclo (5 artefatos, 40 avaliações de dimensão, 5 N/A):** 10 Desvios, 12 Lacunas, 13 Conformidades.

## Interpretação

Este ACR fecha o ciclo confirmando o padrão mais forte já observado: **Narrativa e Organização (IA) estão em desvio em 4 dos 5 artefatos** (todos exceto o Header em Narrativa); **Linguagem Visual está em conformidade nos 5 de 5**; **Componentes está em conformidade em 3 de 5**, com as duas lacunas concentradas em Hero e Footer — nunca nas páginas de conteúdo (Foundation, Architecture).

A segunda ocorrência de Semantic Drift (ver RP-001, seção "Threats to Validity") é o achado mais importante deste ACR especificamente: ela transforma um fenômeno observado uma vez (possível acaso) em um **padrão recorrente com pelo menos duas instâncias independentes** (Foundation e Architecture) — ambas páginas cujo nome pré-existia à definição do NAR-001, e cujo significado mudou depois. Isso é evidência mais forte do que a do ACR-003 sozinho para justificar, no futuro, o desdobramento da categoria "Arquitetura" em subtipos, conforme já cogitado no RP-001.

## Recomendações (não implementadas nesta revisão)

1. Redefinir o propósito da rota `/architecture` antes de escrever conteúdo: ela deve comunicar a tecnologia em nível conceitual (NAR-001), não ADRs/diagramas técnicos — esses já têm lar em `docs/adr/` e não precisam de uma página pública dedicada a "documentação de sistema".
2. Adicionar CTA de saída para `/research`, conforme NAR-001.
3. Ao escrever o conteúdo real, usar como checklist as camadas do UXA-001 §2 para esta página, evitando repetir a moldura do placeholder atual.

## Referências

- [[NAR-001_Narrative_Architecture.md]]
- [[IA-001_Information_Architecture.md]]
- [[UXA-001_UX_Architecture.md]]
- [[ACR-001_Home_Hero.md]]
- [[ACR-002_Header_Navigation.md]]
- [[ACR-003_Foundation_Section.md]]
- [[ACR-004_Footer.md]]
- [[../research/RP-001_Architectural_Transformation_Pipeline.md]]
- `src/app/architecture/page.tsx`
