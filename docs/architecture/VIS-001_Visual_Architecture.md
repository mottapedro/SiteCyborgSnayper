# VIS-001: Visual Architecture

## Status

Rascunho consolidado — princípios derivados por rastreabilidade de BD-001/BA-001/BP-001/BV-001/BI-001/DS-001/ADR-001 (ver Matriz de Rastreabilidade). Nenhum valor concreto novo foi introduzido.

## Contexto

O UXA-001 ([[UXA-001_UX_Architecture.md]]) definiu jornada, profundidade, progressive disclosure e CTAs — mas nenhuma decisão visual. O BI-001 ([[../brand/BI-001-Visual-Identity.md]]) e o DS-001 ([[../visual/DS-001-Design-System.md]]) já existem, mas operam no nível de **valores concretos** (paleta neutra provisória, Inter, espaçamento 4px) — não existe, entre UXA-001 e esses dois documentos, uma camada que explique **por que** esses valores devem existir e como se relacionam à estrutura cognitiva definida nas camadas anteriores.

Este documento é essa camada.

## Objetivo

Responder: **como a arquitetura da experiência (UXA-001) se materializa visualmente sem alterar sua estrutura cognitiva?**

VIS-001 não decide narrativa (NAR-001), não decide organização de conhecimento (IA-001), não decide jornada ou progressive disclosure (UXA-001). VIS-001 traduz essas decisões em uma linguagem visual — e essa linguagem, uma vez definida aqui em princípios, é implementada em valores concretos no DS-001.

Nenhuma cor, fonte, ícone, sombra ou borda específica é decidida neste documento — isso já existe (ainda que provisoriamente) em BI-001/DS-001, ou será decidido lá.

## 1. Objetivo

_(ver seção acima — mantido como item da lista por consistência com a estrutura proposta)_

## Matriz de Rastreabilidade

VIS-001 não introduz princípios novos — ele **consolida** decisões já aceitas em BD-001/BA-001/BP-001/BV-001/BI-001/DS-001, elevando-as de "regra de marca" ou "token de design" a princípio arquitetural explícito. Cada seção abaixo cita sua origem:

| Princípio Visual (seção) | Origem | Trecho/decisão de origem |
| --- | --- | --- |
| Neutralidade cromática e formal | BI-001, BA-001 | BI-001: paleta neutra, "evitar cores vibrantes, elementos militares, exageros visuais"; BA-001: arquétipo Sábio/Cientista, "não somos uma arma financeira" |
| Clareza tipográfica | BV-001, BI-001 | BV-001: tom "claro, preciso"; BI-001: tipografia Inter, estilo "limpo, minimalista, funcional" |
| Hierarquia a serviço do usuário | BP-001 | Princípio "Primeiro o usuário" e "Conteúdo sobre forma" |
| Ritmo/espaçamento sistemático | DS-001 | Token de espaçamento em escala de 4px |
| Cor como função, não decoração | BD-001, BA-001 | BD-001, valor "Confiança: transparência total sobre como o sistema opera"; BA-001, rejeição de estética de "dinheiro fácil" |
| Componentização antes de página | BP-001, ADR-001 | BP-001: "Arquitetura antes da implementação"; ADR-001: adoção de shadcn/ui (Radix + Tailwind) como base componível |
| Consistência ao longo do tempo | DS-001 | Princípio "Consistência: tokens em todo o sistema" |

## 2. Princípios Visuais

1. **Neutralidade é uma escolha de arquétipo, não falta de identidade.** BI-001 já rejeita "cores vibrantes", "elementos militares", "miras, armas, balas", "efeitos cyberpunk"; BA-001 fundamenta o porquê — o arquétipo Sábio/Cientista se comunica por precisão, não por espetáculo. Qualquer decisão visual futura que introduza elementos "chamativos" contradiz diretamente esse arquétipo, não é uma questão de gosto.
2. **Forma nunca precede conteúdo.** Herdado de BP-001 ("Conteúdo sobre forma"): nenhum elemento visual pode existir apenas por apelo estético — todo elemento visual deve ser rastreável a uma necessidade de hierarquia, ritmo ou clareza definida neste documento.
3. **A linguagem visual é honesta sobre o estágio do projeto.** BI-001 se declara "provisório" — isso é, em si, um princípio: a linguagem visual deve comunicar apenas o que já está consolidado, sem simular uma identidade definitiva antes de ela existir (consistente com BV-001, "seja honesto sobre limitações").

## 3. Hierarquia Visual

Herdado de BP-001 ("Primeiro o usuário") e diretamente acoplado às camadas de progressive disclosure do UXA-001 (§2):

- **Camada 1** (sempre visível) deve ser sempre o elemento de maior peso visual da página — não necessariamente o maior em tamanho, mas o primeiro a ser percebido.
- **Camada 2 e 3** devem ser visualmente subordinadas a Camada 1 por padrão (menor contraste, menor prioridade de leitura), tornando-se visualmente equivalentes apenas no momento em que o usuário já decidiu avançar (ex.: ao expandir/rolar).
- Nenhuma página pode ter dois elementos de Camada 1 competindo por atenção — isso violaria tanto este princípio quanto o invariante narrativo "uma ideia por camada" do NAR-001/UXA-001.

## 4. Ritmo e Espaçamento

DS-001 já define a unidade (escala de 4px); o princípio que a justifica: o ritmo de espaçamento existe para que a leitura progressiva (UXA-001) tenha "pausas" visuais consistentes entre camadas — o espaçamento entre Camada 1 e Camada 2 de uma página deve ser perceptivelmente diferente do espaçamento interno de uma mesma camada, para que a estrutura de revelação seja sentida antes mesmo de ser lida.

## 5. Arquitetura Tipográfica

BI-001/DS-001 já fixam Inter como fonte única. O princípio arquitetural: uma única família tipográfica reforça a "clareza sem hierarquia artificial" (BV-001) — a hierarquia entre título institucional, corpo de texto e dado técnico/código deve vir de peso, tamanho e espaçamento dentro da mesma família, nunca de misturar fontes decorativas, o que introduziria ruído visual incompatível com o arquétipo Sábio/Cientista (BA-001).

## 6. Arquitetura Cromática

A paleta hoje é neutra e provisória (BI-001). A função que a cor cumpre — independente de quais valores hex venham a ser definidos como identidade definitiva — é:

- Reforçar neutralidade institucional (BA-001: rejeição de "dinheiro fácil"/cores vibrantes associadas a trading especulativo).
- Comunicar transparência (BD-001, valor "Confiança: transparência total sobre como o sistema opera") — cor nunca é usada para ocultar ou dramatizar informação, apenas para diferenciar hierarquia (§3).
- Qualquer expansão futura de paleta (ex.: cor de destaque para CTAs) deve ser avaliada contra este princípio antes de ir para DS-001 — a pergunta de aceite é "essa cor reforça neutralidade e transparência, ou introduz drama visual?".

## 7. Arquitetura de Componentes

Os componentes já listados em DS-001 (atoms: Button, Badge, Separator, Card; molecules: Navigation Menu, Card Grid; organisms: Header, Footer, Hero Section) se organizam pela mesma lógica de camadas do UXA-001:

- **Atoms e molecules** (Button, Badge, Card) tendem a servir Camada 1 — unidades pequenas, de leitura imediata.
- **Organisms** (Hero Section, Card Grid) tendem a compor Camada 1+2 — blocos que já anunciam que há mais conteúdo abaixo.
- **Templates** (Documentation Layout) servem majoritariamente Camada 3 — layout para quem já decidiu aprofundar.

Princípio herdado de BP-001 ("Arquitetura antes da implementação") e ADR-001 (adoção de shadcn/ui sobre Radix): nenhuma página propõe um componente visual novo antes de verificar se um componente existente em DS-001 já cobre a mesma função em outra camada.

## 8. Consistência Visual

Herdado do princípio "Consistência: tokens em todo o sistema" do DS-001, elevado a regra de processo: toda nova página ou seção deve, nesta ordem, (1) tentar reutilizar um componente/token existente, (2) se não servir, propor uma extensão do token/componente existente, (3) só então propor algo genuinamente novo — e, quando propuser algo novo, deve justificá-lo contra a Matriz de Rastreabilidade acima, não contra preferência pessoal.

## 9. Relação com DS-001

O DS-001 ([[../visual/DS-001-Design-System.md]]) é a implementação concreta dos princípios definidos aqui: tokens (cor, tipografia, espaçamento, borda, elevação) e componentes (atoms → templates). Qualquer valor em DS-001 deve ser rastreável a um princípio deste documento; se não for, o valor é arbitrário e deveria ser revisado.

Esta relação espelha a mesma disciplina já usada entre NAR-001 → IA-001 → UXA-001: cada documento define contratos, o seguinte os implementa.

## Fora de escopo

- Valores concretos de cor, tipografia, espaçamento — definidos em **BI-001** (provisório) e formalizados em **DS-001**.
- Implementação de componentes em código — já existe em `src/components/`, fora do escopo documental.
- Decisões de jornada, navegação ou narrativa — pertencem a **UXA-001**, **IA-001** e **NAR-001**, respectivamente; este documento não os reabre.

## Decisões derivadas

_Preencher à medida que este documento gerar mudanças em BI-001/DS-001. Pendência conhecida: BI-001 já se declara "provisório" — quando a identidade visual definitiva for decidida, ela deve ser validada contra os princípios deste documento antes de substituir BI-001._

## Referências

- [[UXA-001_UX_Architecture.md]]
- [[../brand/BI-001-Visual-Identity.md]]
- [[../visual/DS-001-Design-System.md]]
- [[../brand/BA-001-Brand-Archetypes.md]]
