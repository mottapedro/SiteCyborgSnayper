# ACR-004: Footer — Architecture Conformance Review

## Status

Concluído — quarta revisão de conformidade.

## Artefato auditado

`src/components/layout/footer.tsx` (íntegro, 62 linhas).

## Resultado por dimensão

| Dimensão | Origem | Resultado | Causa | Evidência |
| --- | --- | --- | --- | --- |
| Fundação institucional | FS-005 / FG-001 | **Lacuna** | Evolução | Mesma justificativa dos ACRs anteriores. |
| Narrativa | NAR-001 | **Desvio** | Implementação | O footer exibe `siteConfig.description` (`src/lib/constants.ts`): `"Plataforma cognitiva para observação, compreensão e tomada de decisão em mercados financeiros."` — a mesma violação do Princípio de Inversão já registrada no ACR-001 (produto e domínio antes de empresa). Achado relevante: como Hero e Footer usam a mesma fonte de dados conceitual (a descrição institucional do produto), este não é um segundo problema independente — é o **mesmo problema propagado por uma única string compartilhada**, o que muda a recomendação de correção (ver abaixo). |
| Organização | IA-001 | **Desvio** | Implementação | A coluna "Navegação" (`Manifesto, Foundation, Architecture, Research, Roadmap`) é uma lista plana, sem agrupamento Company/Technology/Platform/Documentation — mesma causa raiz do ACR-002. Mitigante parcial: ao contrário do header, o footer já separa `Contato` para uma coluna à parte ("Sobre", junto com `Blog`), em vez de misturá-lo à navegação de conteúdo — um passo, mesmo que não intencional, na direção que o IA-001 recomenda. |
| Conteúdo | CTA-001 | **N/A** | — | Links estáticos, não item de conteúdo multi-instância. |
| Jornada | UXA-001 | **N/A** | — | UXA-001 não define camadas de progressive disclosure para o footer — ele não é parte da jornada de leitura principal de nenhuma página, é elemento persistente. Dimensão não se aplica a este artefato. |
| Linguagem Visual | VIS-001 | **Conformidade** | — | `border-t`, tipografia em `text-sm`/`text-xs`, cores em `text-muted-foreground` — neutro, sem destaque cromático, consistente com VIS-001 §2/§6. |
| Componentes | DS-001 | **Lacuna** | Arquitetura | O footer reutiliza `Separator` (atom) corretamente, mas os links de navegação usam `<a href="...">` nativo em vez do componente `Link` do Next.js já usado em `header.tsx` e `page.tsx`. Isso não contradiz nenhuma decisão documentada — nem VIS-001 nem DS-001 especificam qual primitiva de navegação usar — por isso é classificado como lacuna do documento (DS-001 não cobre "primitivas de navegação" como categoria), não como erro de implementação. |
| Identidade | BD-001/BA-001/BP-001/BV-001/BI-001 | **Conformidade com ressalva** | — | Mesma ressalva do ACR-001: a descrição institucional citada acima corre o risco de ativar a leitura de "produto de trading" que o BA-001 rejeita. Copyright e wordmark (`"[ Cyborg ]"`) são neutros e consistentes com BV-001. |

## Matriz-resumo

| Artefato | Foundation | NAR | IA | CTA | UXA | VIS | DS | Brand | Resultado geral |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Home Hero (ACR-001) | Lacuna | Desvio | Desvio | N/A | Desvio | Conforme | Lacuna | Conforme (ressalva) | Não conforme — 3 desvios |
| Header / Navigation (ACR-002) | Lacuna | Conforme | Desvio | N/A | Lacuna | Conforme | Conforme | Conforme | Não conforme — 1 desvio |
| Foundation Section (ACR-003) | Lacuna | Desvio | Desvio | N/A | Lacuna | Conforme | Conforme | Lacuna | Não conforme — 2 desvios |
| Footer (ACR-004) | Lacuna | Desvio | Desvio | N/A | N/A | Conforme | Lacuna | Conforme (ressalva) | Não conforme — 2 desvios |

## Interpretação

Dois achados deste ACR mudam a leitura acumulada dos quatro casos:

1. **O desvio de Narrativa não é 4 problemas — é 1 problema com 2 sintomas.** Hero e Footer compartilham a violação do Princípio de Inversão porque ambos derivam, direta ou indiretamente, da mesma descrição institucional do produto. Isso é uma boa notícia para a fase de correção: ajustar `siteConfig.description` (e o texto equivalente hardcoded no Hero) resolve dois achados de uma vez, não dois trabalhos separados.
2. **Primeiro sinal, mesmo que não intencional, de conformidade parcial com IA-001 na prática:** o footer já isola `Contato` da navegação de conteúdo principal — exatamente a recomendação que o IA-001 fez e que o header (ACR-002) ainda não segue. Isso sugere que a separação "conteúdo vs. utilitário" já existe como instinto de implementação em alguns lugares do código, só não foi generalizada.

O desvio de Organização (IA) se repete pela terceira vez (ACR-002, ACR-003 por extensão de significado, e agora ACR-004) com a mesma causa "Implementação" — reforçando que a reestruturação de navegação em duas camadas do IA-001 é a correção de maior impacto entre as recomendações acumuladas até aqui, por afetar header e footer simultaneamente.

## Recomendações (não implementadas nesta revisão)

1. Reescrever `siteConfig.description` em `src/lib/constants.ts` seguindo o Princípio de Inversão do NAR-001 — isso corrige Hero e Footer ao mesmo tempo (ver achado 1 acima).
2. Aplicar a mesma reestruturação de navegação recomendada no ACR-002 (duas camadas, Company/Technology/Platform/Documentation) também à coluna "Navegação" do footer, mantendo a separação já existente de `Contato`/`Blog` na coluna "Sobre".
3. Avaliar se `<a>` nativo deveria ser padronizado para `Link` do Next.js em todo o projeto — não é uma decisão arquitetural (nenhum documento a rege), é uma decisão técnica a ser tomada e, então, documentada (candidata a um ADR, não a um VIS/DS).

## Referências

- [[NAR-001_Narrative_Architecture.md]]
- [[IA-001_Information_Architecture.md]]
- [[VIS-001_Visual_Architecture.md]]
- [[ACR-001_Home_Hero.md]]
- [[ACR-002_Header_Navigation.md]]
- [[ACR-003_Foundation_Section.md]]
- [[../research/RP-001_Architectural_Transformation_Pipeline.md]]
- `src/components/layout/footer.tsx`
- `src/lib/constants.ts`
