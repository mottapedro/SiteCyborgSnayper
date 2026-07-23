# UXA-001: User Experience Architecture

## Status

Rascunho

## Contexto

O NAR-001 ([[NAR-001_Narrative_Architecture.md]]) definiu **o que** comunicar e em que ordem cognitiva (5 etapas). O IA-001 ([[IA-001_Information_Architecture.md]]) definiu **como o conhecimento é organizado** — públicos, taxonomia, navegação em duas camadas. Nenhum dos dois resolve a pergunta seguinte:

> **Como cada público efetivamente percorre essa organização, e o que ele vê primeiro, depois, e só se for atrás?**

Este documento não desenha telas. Wireframes, layout e estados visuais pertencem a **VIS-001** e **DS-001**. UXA-001 define a experiência no nível de sequência e revelação de informação — o contrato que VIS-001 e DS-001 vão implementar visualmente.

## Objetivo

Traduzir a jornada cognitiva do NAR-001 e a organização de conhecimento do IA-001 em uma arquitetura de experiência: o que cada público vê em cada momento, onde ocorre progressive disclosure, e onde cada CTA aparece — sem especificar como isso é visualmente implementado.

## 1. Jornada por Público

Cruzamento entre a jornada cognitiva do NAR-001 (5 etapas, universal) e os públicos do IA-001 (cada um entra por um ponto diferente, conforme o Mapa de Descoberta). Nem todo público percorre as 5 etapas na íntegra — cada um pode saltar direto para a etapa que responde sua pergunta central:

| Público (IA-001 §2-3) | Etapa NAR-001 onde entra | Etapa até onde aprofunda |
| --- | --- | --- |
| Desenvolvedor | Etapa 4 (tecnologia) | Etapa 5 (produto) + Documentation completa |
| CTO / decisor técnico | Etapa 1 (quem somos) | Etapa 4 (tecnologia) |
| Investidor | Etapa 1 (quem somos) | Etapa 4 (tecnologia) — raramente aprofunda em Documentation |
| Pesquisador | Etapa 3 (como pensamos) | Etapa 4 (tecnologia) + Research |
| Cliente corporativo | Etapa 2 (problema) | Etapa 5 (produto) |
| Comunidade open source | Etapa 4 (tecnologia) | Documentation completa |
| Enterprise Partner | Etapa 1 (quem somos) | Etapa 4 (tecnologia) — foco em integração, não em produto único |

_A validar: esta tabela assume que cada público consegue "entrar" diretamente em qualquer etapa via navegação (IA-001 §5) sem precisar passar pelas anteriores. Isso é uma decisão de UX (permitir atalho) e deve ser confirmada — a alternativa é forçar todo visitante pela etapa 1 antes de liberar as demais, o que é mais alinhado ao "controle narrativo" mas pior para quem já sabe o que busca._

## 2. Progressive Disclosure por Página

O que cada página revela primeiro (acima da dobra / primeiro bloco de leitura) versus o que fica disponível apenas para quem avança — usando a "Mensagem principal por página" do NAR-001 como a camada 1 obrigatória:

| Página | Camada 1 (sempre visível) | Camada 2 (revelada ao avançar/rolar) | Camada 3 (só quem clica para aprofundar) |
| --- | --- | --- | --- |
| Home | Frase institucional (NAR-001) + quem é a Cyborg | Problema que a empresa resolve | Link para Manifesto/Foundation |
| Manifesto | Por que a Cyborg existe (declaração de intenção) | Postura científica/transparente diante do problema | Link para Foundation |
| Foundation | Invariantes e princípios centrais (BP-001/BA-001 tornados públicos) | Detalhamento de cada princípio | Link para Architecture |
| Architecture | Visão conceitual da tecnologia (nível NAR-001, não implementação) | Como a tecnologia é estruturada | Link para Research |
| Research | Evidências e método científico | Papers/referências individuais | — |
| Roadmap | Visão de evolução incremental | Marcos concretos, sem datas especulativas | — |
| Blog | Post mais recente / mais relevante | Lista de posts por categoria (CTA-001) | Post individual |
| Contato | Canal institucional direto | — | — |

_A validar: "Camada 2" e "Camada 3" aqui descrevem intenção de revelação progressiva, não mecanismo (scroll, clique, accordion) — esse mecanismo é decisão de VIS-001/DS-001._

## 3. Mapeamento de CTAs na Jornada

Herdado diretamente da coluna "CTA esperado" do NAR-001 (mensagem por página), organizado como fluxo:

```text
Home → (Manifesto | Foundation)
Manifesto → Foundation
Foundation → Architecture
Architecture → Research
Research → Roadmap
Roadmap → (Blog | Contato)
Blog → (Foundation | Architecture, quando o post referencia um princípio/conceito)
Contato → [fim de fluxo — canal institucional, sem próximo passo prescrito]
```

Regra herdada dos Invariantes Narrativos (NAR-001): nenhum CTA deste fluxo é de conversão comercial ("comece agora", "cadastre-se") — todos avançam para mais profundidade de conhecimento ou para o canal de contato institucional.

## 4. Redução de Carga Cognitiva

Princípios operacionais para não perder rigor técnico (invariante NAR-001: "nunca simplificar ao ponto de imprecisão" — implícito no tom de voz BV-001) enquanto se mantém acessível a públicos não-técnicos (investidor, cliente corporativo):

1. **Uma ideia por camada 1.** A camada 1 de cada página (seção 2) nunca introduz mais de um conceito novo — se Home precisa apresentar "empresa" e "problema", isso é camada 1 e camada 2, não os dois juntos.
2. **Jargão técnico nunca aparece sem explicação na primeira ocorrência**, consistente com BV-001 ("use linguagem técnica quando necessário, mas sempre explique").
3. **Nenhuma página exige que o visitante já tenha lido a anterior** para entender sua camada 1 — cada camada 1 é autocontida, mesmo que a camada 3 assuma contexto prévio.
4. **Extensão decrescente por profundidade.** Camada 1 é sempre a mais curta (poucas frases); a extensão pode crescer nas camadas seguintes — nunca o contrário.

## Fora de escopo

- Wireframes, componentes visuais e estados de interação — tratados em **VIS-001** e **DS-001**.
- Mecanismo técnico de progressive disclosure (scroll, accordion, tabs, paginação) — decisão de implementação, não de arquitetura de experiência.
- Copywriting final de cada página — decisão de conteúdo, ainda que deva respeitar as camadas definidas aqui.

## Decisões derivadas

_Preencher à medida que este documento gerar mudanças em VIS-001/DS-001 ou specs. Pendência conhecida: validar se públicos podem "entrar" em qualquer etapa da jornada sem passar pelas anteriores (seção 1) — decisão que afeta diretamente a estrutura de navegação já definida em IA-001._

## Referências

- [[NAR-001_Narrative_Architecture.md]]
- [[IA-001_Information_Architecture.md]]
- [[CTA-001_Content_Architecture.md]]
