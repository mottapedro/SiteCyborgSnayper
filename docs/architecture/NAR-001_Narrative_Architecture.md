# NAR-001: Arquitetura Narrativa Institucional

## Status

Rascunho — seções fundacionais consolidadas; seções históricas marcadas como **proposta a validar** (ver resumo de entrega desta revisão, fora deste arquivo, para a lista de pontos que dependem de decisão humana).

## Contexto

Após a conclusão da Foundation Infrastructure do website institucional, o projeto entra em uma nova fase: a construção da sua arquitetura de comunicação.

Até este momento, o foco esteve na criação da infraestrutura técnica, da organização documental e da governança do repositório.

A partir deste documento, o foco passa a ser definir como a Cyborg Tecnologia será compreendida por seus diferentes públicos.

A Arquitetura Narrativa estabelece a sequência lógica de comunicação do portal, garantindo que todas as futuras decisões de UX, conteúdo, identidade visual e design permaneçam coerentes com os princípios institucionais definidos pela Foundation e pelo Enterprise Brand Operating System (EBOS).

## Objetivo

Estabelecer a arquitetura narrativa institucional do website da Cyborg Tecnologia e do Cyborg Snayper Universal, definindo como conceitos, tecnologias e produtos serão apresentados ao visitante de forma progressiva, consistente e rastreável.

## Missão

Definir a sequência lógica de comunicação, a jornada cognitiva do visitante e os princípios que orientarão todo o conteúdo do portal.

Este documento está para a comunicação do site assim como um ADR está para a arquitetura de software: define a estrutura fundamental sobre a qual páginas, seções, UX e design visual serão construídos — para que deixem de ser decisões isoladas e passem a seguir uma narrativa única e consistente.

## Relação Cyborg Tecnologia ↔ Cyborg Snayper Universal

> **Proposta a validar.** Os documentos EBOS atuais ([[brand]]) definem apenas o Cyborg Snayper Universal, tratado como a própria entidade ("não é um robô de trading, é uma plataforma cognitiva"). Este documento assume — para fins de construção da narrativa — uma estrutura de duas camadas:
>
> - **Cyborg Tecnologia** — a empresa. Desenvolve uma tecnologia de base (proposta de nome: **Operational Context Engine**) para transformar dados observados em contexto operacional confiável.
> - **Cyborg Snayper Universal** — a primeira aplicação dessa tecnologia, no domínio de mercados financeiros.
>
> Essa camada adicional (empresa → tecnologia → produto) ainda não existe nos documentos BD-001/BA-001/BP-001, que foram escritos apenas na perspectiva do produto. **Antes de publicar qualquer página com esse enquadramento, é necessário validar formalmente essa relação — idealmente com um BD-002 ou aditivo ao BD-001** que declare a Cyborg Tecnologia como entidade e o Operational Context Engine como tecnologia nomeada.

## Princípio de inversão

O padrão de mercado para sites de tecnologia costuma abrir pelo produto. Este projeto propõe a ordem inversa — abrir pela empresa, depois o problema, depois a filosofia/tecnologia, e só então o produto:

1. **Quem é a Cyborg Tecnologia?**
2. **Qual problema ela resolveu?**
3. **Qual tecnologia foi criada?**
4. **Por que o Cyborg Snayper é a primeira aplicação dessa tecnologia?**

Justificativa (fundamentada em [[brand]]):

- **BA-001** posiciona o arquétipo como *O Sábio / O Cientista* — uma entidade de conhecimento e observação, não de conquista. Abrir pelo produto (um sistema que atua em mercados financeiros) ativaria por padrão o arquétipo oposto (*O Herói* / *O Fora-da-lei*, associado a "dinheiro fácil"), que o BA-001 explicitamente rejeita ("Não somos uma arma financeira").
- **BP-001** declara como primeiro princípio de marca "Arquitetura antes da implementação". A ordem empresa → problema → tecnologia → produto é a tradução narrativa literal desse princípio: o produto é a implementação; a arquitetura (a tecnologia e o raciocínio que a originou) vem antes.
- **BV-001** pede tom "claro, preciso, confiança sem arrogância" e rejeita "tom de venda agressivo". Abrir pelo produto tende a puxar a página para linguagem comercial (features, benefícios, chamada à ação de conversão). Abrir pela empresa e pelo problema mantém o registro institucional.

## Narrativa Institucional

> **Proposta a validar.** Frase única que funciona como o "norte" do site inteiro — todo conteúdo futuro (Home, README, GitHub, pitch deck, investor deck) deve ser rastreável até ela:

> A Cyborg Tecnologia desenvolve tecnologias capazes de transformar fatos observados em contexto operacional confiável, permitindo que sistemas tomem decisões fundamentadas por evidências em diferentes domínios de aplicação.
>
> Por que esta frase e não outra:

- Fala da **Cyborg Tecnologia** (empresa), não do Cyborg Snayper Universal (produto) — mercados financeiros não aparecem, o que deixa a frase reutilizável em qualquer domínio futuro de aplicação.
- Usa vocabulário já presente no EBOS (BD-001: "observar, compreender, decidir"; BA-001: "busca pela verdade através de dados e evidências") em vez de introduzir termos novos.
- Não promete resultado ("decisões mais informadas", não "decisões lucrativas") — consistente com o invariante "nunca prometer resultados financeiros".

**Dependência:** esta frase só pode ser considerada final depois que a existência da Cyborg Tecnologia como entidade separada do produto for validada (ver seção anterior).

## Jornada cognitiva do visitante

| Etapa | Pergunta | Percepção que deve ficar antes de avançar |
| --- | --- | --- |
| 1 | Quem somos? | A Cyborg é uma empresa de engenharia orientada por método científico, não uma marca de produto financeiro. |
| 2 | Qual problema existe? | Decisões em sistemas complexos hoje são tomadas com contexto insuficiente ou não-rastreável — o problema é estrutural, não específico de um mercado. |
| 3 | Como pensamos? | A resposta da Cyborg ao problema é filosófica e metodológica antes de ser um produto: observação rigorosa, transparência, evolução incremental. |
| 4 | Qual tecnologia construímos? | Existe uma tecnologia de base, nomeada e documentada, que resolve o problema de contexto operacional — ela é reaproveitável além de um único domínio. |
| 5 | Como essa tecnologia se materializa no Cyborg Snayper Universal? | O Cyborg Snayper Universal é uma consequência da tecnologia, não seu ponto de partida; mercados financeiros são a primeira aplicação, não a identidade da empresa. |

O espaço entre a etapa 2 (problema) e a etapa 4 (tecnologia) é ocupado pela etapa 3 — a filosofia/forma de pensar da Cyborg. É esse espaço que evita que o produto pareça surgir do nada.

## Mensagem principal por página

| Página | Pergunta do visitante | Mensagem principal | Objetivo institucional | CTA esperado |
| --- | --- | --- | --- | --- |
| Home | Quem é a Cyborg e por que devo confiar? | Somos uma empresa de engenharia que transforma observação em contexto operacional confiável; o Cyborg Snayper Universal é a primeira prova disso. | Criar confiança institucional em menos de 30 segundos de leitura. | Explorar o Manifesto ou a Foundation — nunca "comece a operar" ou equivalente comercial. |
| Manifesto | Por que a Cyborg existe? | Declaração de intenção: o problema que motivou a empresa e a postura (científica, transparente) diante dele. | Estabelecer identidade e diferenciar-se do arquétipo de "robô de trading". | Ler a Foundation para entender os princípios que sustentam essa postura. |
| Foundation | Quais são as regras que a Cyborg nunca quebra? | Os princípios e invariantes que orientam toda decisão de produto e comunicação (BP-001, BV-001, BA-001 tornados públicos). | Demonstrar rigor e previsibilidade — a empresa é governada por princípios, não por oportunismo. | Ir para Architecture para ver os princípios aplicados tecnicamente. |
| Architecture | Como a tecnologia realmente funciona? | Visão da tecnologia de base (contexto operacional) e de como ela é estruturada — nível conceitual, não implementação de código. | Sustentar a credibilidade técnica sem recorrer a jargão de marketing. | Ir para Research para evidências que embasam essas escolhas técnicas. |
| Research | Isso é fundamentado ou é discurso? | Evidências, referências e método científico por trás das decisões técnicas e de produto. | Reforçar rigor científico como diferencial, não promessa. | Explorar o Roadmap para ver a evolução planejada. |
| Roadmap | Para onde isso está indo? | Evolução incremental planejada, coerente com o princípio de "evolução incremental" do BP-001 — sem prazos especulativos ou promessas de retorno. | Comunicar visão de longo prazo sem hype. | Assinar atualizações (blog) ou entrar em contato institucional. |
| Blog | O que a Cyborg está aprendendo/publicando agora? | Conteúdo contínuo que reforça, caso a caso, os mesmos princípios já declarados — nunca introduz uma narrativa nova. | Manter confiança viva ao longo do tempo, fora do ciclo de lançamento de produto. | Voltar à Foundation ou Architecture quando um post referenciar um princípio ou conceito técnico. |
| Contato | Como eu (investidor, cliente, parceiro) inicio uma conversa real? | Canal institucional direto — sem formulário de "cadastre-se e comece agora". | Filtrar para conversas qualificadas (parceria, investimento, imprensa), não captura de leads de varejo. | Enviar mensagem institucional. |

## Invariantes Narrativos

Guardrails permanentes — qualquer conteúdo futuro (novas páginas, seções, posts de blog, pitch deck) deve obedecê-los. Redigidos no mesmo registro dos documentos Foundation/EBOS, para que possam ser citados como regra, não como sugestão:

1. Toda página deve responder a uma pergunta explícita do visitante, declarada antes de a página ser escrita.
2. Toda afirmação deve ser sustentada por evidência ou documentação rastreável — nunca por adjetivo.
3. A tecnologia é apresentada antes do produto; o produto é apresentado como consequência da tecnologia, nunca como ponto de partida.
4. Mercados financeiros — e qualquer outro domínio de aplicação futuro — são apresentados como *aplicação* da tecnologia, nunca como *identidade* da empresa.
5. Nunca utilizar linguagem baseada em hype ou tom de venda agressivo.
6. Nunca prometer resultados financeiros ou desempenho futuro.
7. Nunca utilizar imagética militar, bélica ou de conquista (consistente com BA-001 e BI-001).
8. Toda comunicação deve fortalecer confiança institucional acima de conversão de curto prazo.
9. Nenhuma página nova é publicada sem antes ser mapeada nesta arquitetura narrativa (tabela de mensagem por página) e, quando aplicável, no IA-001.

## Fora de escopo

- Sitemap, menu e taxonomia definitivos — tratados em **IA-001 (Information Architecture)**.
- Fluxos de interação, wireframes e progressive disclosure — tratados em **UXA-001 (UX Architecture)**.
- Identidade visual e expressão de marca — tratados em **VIS-001 (Visual Architecture)**.
- Tokens e componentes — tratados em **DS-001 (Design System)**, já iniciado em [[visual]].

## Decisões derivadas

_Preencher à medida que este documento gerar ADRs, specs ou mudanças de conteúdo concretas, com link para o documento correspondente. Candidato imediato: um BD-002 (ou aditivo ao BD-001) formalizando a relação Cyborg Tecnologia / Cyborg Snayper Universal — ver seção "Relação Cyborg Tecnologia ↔ Cyborg Snayper Universal"._

## Referências

- [[brand]] — Brand DNA (BD-001), Brand Archetypes (BA-001), Brand Principles (BP-001), Brand Voice (BV-001)
- [[foundation]] — Foundation Statements
