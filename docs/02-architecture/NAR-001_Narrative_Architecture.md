# NAR-001: Arquitetura Narrativa Institucional

## Status

Rascunho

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

## Princípio de inversão

O padrão de mercado para sites de tecnologia costuma abrir pelo produto. Este projeto propõe a ordem inversa — abrir pela empresa, depois o problema, depois a filosofia/tecnologia, e só então o produto:

1. **Quem é a Cyborg Tecnologia?**
2. **Qual problema ela resolveu?**
3. **Qual tecnologia foi criada?**
4. **Por que o Cyborg Snayper é a primeira aplicação dessa tecnologia?**

_Justificar aqui por que essa inversão é a escolha certa para esta audiência/marca (referência: [[05-ebos]] — Brand DNA, Brand Voice)._

## Narrativa Institucional

_Frase única que funciona como o "norte" do site inteiro — todo conteúdo futuro deve ser rastreável até ela. Proposta a validar:_

> A Cyborg Tecnologia desenvolve tecnologias capazes de transformar fatos observados em contexto operacional confiável, permitindo que sistemas tomem decisões fundamentadas por evidências em diferentes domínios de aplicação.

## Jornada cognitiva do visitante

| Etapa | Pergunta | Percepção que deve ficar antes de avançar |
| --- | --- | --- |
| 1 | Quem somos? |  |
| 2 | Qual problema existe? |  |
| 3 | Como pensamos? |  |
| 4 | Qual tecnologia construímos? |  |
| 5 | Como essa tecnologia se materializa no Cyborg Snayper Universal? |  |

O espaço entre a etapa 2 (problema) e a etapa 4 (tecnologia) é ocupado pela etapa 3 — a filosofia/forma de pensar da Cyborg. É esse espaço que evita que o produto pareça surgir do nada.

## Mensagem principal por página

| Página | Pergunta do visitante | Mensagem principal | Objetivo institucional |
| --- | --- | --- | --- |
| Home |  |  |  |
| Manifesto |  |  |  |
| Foundation |  |  |  |
| Architecture |  |  |  |
| Research |  |  |  |
| Roadmap |  |  |  |
| Blog |  |  |  |
| Contato |  |  |  |

## Invariantes Narrativos

Guardrails que qualquer conteúdo futuro (novas páginas, seções, posts de blog) deve obedecer para manter a coerência com esta arquitetura:

- Toda página deve responder a uma pergunta explícita do visitante.
- Toda afirmação deve ser sustentada por evidência ou documentação rastreável.
- A tecnologia é apresentada antes do produto.
- O produto é apresentado como consequência da visão da empresa, nunca como ponto de partida.
- Nunca utilizar linguagem baseada em hype.
- Nunca prometer resultados financeiros.
- Toda comunicação deve fortalecer confiança institucional.

## Fora de escopo

- Sitemap, menu e taxonomia definitivos — tratados em **IA-001 (Information Architecture)**.
- Fluxos de interação, wireframes e progressive disclosure — tratados em **UXA-001 (UX Architecture)**.

## Decisões derivadas

_Preencher à medida que este documento gerar ADRs, specs ou mudanças de conteúdo concretas, com link para o documento correspondente._

## Referências

- [[05-ebos]] — Brand DNA, Brand Voice, Brand Principles
- [[00-foundation]] — Foundation Statements
