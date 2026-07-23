# ACR-003: Foundation Section — Architecture Conformance Review

## Status

Concluído — terceira revisão de conformidade (vocabulário e classificação de causa conforme [[../foundation/CEF-DOC-TYPES.md]] regras 6-7).

## Artefato auditado

`src/app/foundation/page.tsx` (íntegro, 72 linhas).

## Resultado por dimensão

| Dimensão | Origem | Resultado | Causa | Evidência |
| --- | --- | --- | --- | --- |
| Fundação institucional | FS-005 / FG-001 | **Lacuna** | Evolução | Página não referencia Cyborg Tecnologia/OCE — mesma justificativa dos ACRs anteriores: ainda não institucionalizados. |
| Narrativa | NAR-001 | **Desvio** | Implementação | NAR-001 define o CTA esperado desta página como "ir para Architecture". A página termina após a grade de cards, sem nenhum link ou botão para `/architecture`. O documento decide, a implementação não segue. |
| Organização | IA-001 | **Desvio** | Arquitetura | Achado mais importante deste ACR: os 6 "pillars" exibidos na página (`Brand DNA`, `Brand Principles`, `Brand Archetypes`, `Brand Voice`, `Visual Identity`, `Design System`) correspondem exatamente aos documentos hoje organizados em `docs/brand/` e `docs/visual/` — não a `docs/foundation/` (FS-005, FG-001), que é o domínio que a taxonomia do IA-001 §6 associa à categoria "Foundation". Ou seja: a página chamada "Foundation" já implementava, antes do IA-001 existir, o conteúdo que hoje pertence aos domínios `brand`/`visual`. Isso não é um erro de quem escreveu o código — é evidência de que o significado de "Foundation" mudou architeturalmente (antes: pilares de marca; depois do FS-005/FG-001 e da separação `brand`/`visual`: fundamentos institucionais da empresa e da tecnologia). A implementação seguiu a definição antiga, que era razoável no momento em que foi escrita. |
| Conteúdo | CTA-001 | **N/A** | — | Página estática de pilares fixos, não é item de conteúdo multi-instância (posts/papers). |
| Jornada | UXA-001 | **Lacuna** | Evolução | UXA-001 §2 define a Camada 1 desta página como "Invariantes e princípios centrais (BP-001/BA-001 tornados públicos)". O conteúdo real hoje é `[Placeholder]` em todos os 6 cards — não há texto substantivo para avaliar conformidade ou desvio de mensagem, só de estrutura (já coberta na dimensão Organização). |
| Linguagem Visual | VIS-001 | **Conformidade** | — | `Badge variant="outline"`, tipografia neutra, grade de cards sem cor de destaque ou efeito dramático — consistente com a neutralidade de VIS-001 §2. |
| Componentes | DS-001 | **Conformidade** | — | Ao contrário do Hero (ACR-001), esta página reutiliza corretamente os componentes existentes: `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent` e `Badge`, todos importados de `@/components/ui`. Nenhum markup duplicado. Este é o primeiro caso de conformidade plena de componentização entre os três ACRs. |
| Identidade | BD-001/BA-001/BP-001/BV-001/BI-001 | **Lacuna** | Evolução | Conteúdo é inteiramente placeholder (`[Placeholder] Identidade e essência da marca.` etc.) — não há texto real para avaliar conformidade com tom (BV-001) ou substância (BD-001/BA-001/BP-001). Estruturalmente, os títulos dos cards já espelham os nomes corretos dos documentos de marca, o que é um bom sinal para quando o conteúdo for escrito. |

## Matriz-resumo

| Artefato | Foundation | NAR | IA | CTA | UXA | VIS | DS | Brand | Resultado geral |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Home Hero (ACR-001) | Lacuna | Desvio | Desvio | N/A | Desvio | Conforme | Lacuna | Conforme (ressalva) | Não conforme — 3 desvios |
| Header / Navigation (ACR-002) | Lacuna | Conforme | Desvio | N/A | Lacuna | Conforme | Conforme | Conforme | Não conforme — 1 desvio |
| Foundation Section (ACR-003) | Lacuna | Desvio | **Desvio** | N/A | Lacuna | Conforme | **Conforme** | Lacuna | Não conforme — 2 desvios |

## Interpretação

Três casos, três causas-raiz diferentes para o desvio de Organização (IA):

- **ACR-001 (Hero):** Implementação — código simplesmente não segue o Mapa de Descoberta.
- **ACR-002 (Header):** Implementação — mesma causa, estrutura de menu nunca foi reconstruída.
- **ACR-003 (Foundation):** **Arquitetura** — aqui a causa não é a implementação estar desatualizada em relação a uma regra estável; é que a própria definição de "Foundation" mudou de significado ao longo da evolução da documentação (de "pilares de marca" para "fundamentos institucionais separados de brand/visual"). Isso é qualitativamente diferente dos dois ACRs anteriores.

Esse terceiro caso é o mais valioso para o RP-001 até agora: ele mostra que o instrumento (ACR) não apenas encontra "código desatualizado" — ele também é capaz de expor quando um **conceito documentado mudou de definição** e a implementação ficou presa à definição anterior. Isso é uma classe de achado que só existe porque a classificação de causa (regra 7 do CEF-DOC-TYPES) foi adotada — sem ela, os três desvios de Organização teriam sido registrados como equivalentes, quando não são.

Também vale registrar o primeiro **caso de controle positivo** de componentização: esta página reutiliza `Card`/`Badge` corretamente, contrastando com a lacuna equivalente no Hero — evidência de que a lacuna de componentes do ACR-001 é uma inconsistência pontual, não um padrão sistêmico do projeto.

Com três ACRs concluídos cobrindo três áreas distintas (mensagem, navegação, conteúdo institucional), o padrão observado é: **Narrativa e Organização (IA) concentram os desvios; Linguagem Visual e Componentes (quando reaproveitados corretamente) concentram as conformidades.**

## Recomendações (não implementadas nesta revisão)

1. Adicionar CTA para `/architecture` ao final da página Foundation, conforme NAR-001.
2. Decisão arquitetural pendente antes de qualquer reescrita de conteúdo: a página "Foundation" do site deve (a) migrar para mostrar FS-005/FG-001 (alinhando-se ao domínio `docs/foundation/`), (b) permanecer mostrando os pilares de marca (alinhando-se a `docs/brand/`+`docs/visual/`, e possivelmente sendo renomeada no menu), ou (c) mostrar ambos em seções distintas. Esta decisão pertence ao IA-001 (ou a uma revisão dele) — não deve ser resolvida ad hoc na implementação.
3. Uma vez decidido (2), substituir o conteúdo `[Placeholder]` pelos textos reais dos documentos correspondentes.

## Referências

- [[NAR-001_Narrative_Architecture.md]]
- [[IA-001_Information_Architecture.md]]
- [[UXA-001_UX_Architecture.md]]
- [[VIS-001_Visual_Architecture.md]]
- [[ACR-001_Home_Hero.md]]
- [[ACR-002_Header_Navigation.md]]
- [[../research/RP-001_Architectural_Transformation_Pipeline.md]]
- `src/app/foundation/page.tsx`
