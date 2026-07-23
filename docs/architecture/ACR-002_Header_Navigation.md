# ACR-002: Header / Navigation — Architecture Conformance Review

## Status

Concluído — segunda revisão de conformidade (vocabulário e classificação de causa conforme [[../foundation/CEF-DOC-TYPES.md]] regras 6-7).

## Artefato auditado

`src/components/layout/header.tsx` (íntegro) e `src/lib/constants.ts` (`navItems`, `siteConfig`) — fonte de dados do menu.

## Resultado por dimensão

| Dimensão | Origem | Resultado | Causa | Evidência |
| --- | --- | --- | --- | --- |
| Fundação institucional | FS-005 / FG-001 | **Lacuna** | Evolução | Header não referencia Cyborg Tecnologia/OCE — mesma justificativa do ACR-001: ambos ainda não institucionalizados. |
| Narrativa | NAR-001 | **Conformidade** | — | A ordem dos itens (`Início, Manifesto, Foundation, Architecture, Research, Roadmap, Blog, Contato`) segue exatamente a sequência de páginas do NAR-001 (tabela "Mensagem principal por página"). Nenhum rótulo usa linguagem comercial ou hype — consistente com os Invariantes Narrativos. |
| Organização | IA-001 | **Desvio** | Implementação | O menu é uma lista plana de 8 itens. Nenhuma das decisões centrais do IA-001 §5 foi implementada: (1) "Início"/Home aparece como item de menu — IA-001 diz explicitamente que Home não deveria ser item de navegação; (2) não existe a navegação em duas camadas (institucional: Company/Technology/Platform/Research/Documentation vs. técnica, dentro de Documentation); (3) `Foundation`, `Architecture`, `Research`, `Roadmap` estão todos no mesmo nível, em vez de agrupados sob "Documentation"; (4) `Contato` está no menu principal como item comum, quando IA-001 recomenda mantê-lo fora do menu de conteúdo, acessível como CTA persistente. Este é, dos três ACRs até agora, o desvio mais extenso: o header implementa a estrutura de navegação anterior ao IA-001, não a que o documento define. |
| Conteúdo | CTA-001 | **N/A** | — | Navegação não é um item de conteúdo multi-instância; dimensão não se aplica. |
| Jornada | UXA-001 | **Lacuna** | Arquitetura | UXA-001 §1 deixou explicitamente "a validar" se públicos podem entrar em qualquer etapa da jornada sem passar pelas anteriores. O header hoje permite exatamente isso (acesso direto a qualquer página a partir de qualquer outra) — mas como o próprio UXA-001 não decidiu se isso é desejável, não há uma regra documentada para contradizer. Fica registrado como lacuna do documento, não da implementação. |
| Linguagem Visual | VIS-001 | **Conformidade** | — | Header sticky com blur sutil (`backdrop-blur`, `bg-background/95`), sem cor de destaque vibrante; transições e o menu mobile usam Framer Motion de forma discreta (opacidade/altura), consistente com "animações discretas" (README) e a neutralidade de VIS-001 §2. Wordmark `"[ Cyborg ]"` é tipográfico, sem ícone ou símbolo dramático. |
| Componentes | DS-001 | **Conformidade** | — | `Header` é um dos organisms explicitamente listados em DS-001. O botão de menu mobile reutiliza o componente `Button` (atom) em vez de um elemento customizado. Ao contrário do ACR-001 (Hero), aqui não há duplicação de componente. |
| Identidade | BD-001/BA-001/BP-001/BV-001/BI-001 | **Conformidade** | — | Wordmark neutro, sem apelo comercial; rótulos de menu diretos e sem hipérbole (BV-001). Nenhum elemento visual entra em conflito com BA-001/BI-001. |

## Matriz-resumo

| Artefato | Foundation | NAR | IA | CTA | UXA | VIS | DS | Brand | Resultado geral |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Home Hero (ACR-001) | Lacuna | Desvio | Desvio | N/A | Desvio | Conforme | Lacuna | Conforme (ressalva) | Não conforme — 3 desvios |
| Header / Navigation (ACR-002) | Lacuna | Conforme | **Desvio** | N/A | Lacuna | Conforme | Conforme | Conforme | Não conforme — 1 desvio |

## Interpretação

O padrão muda em relação ao ACR-001: aqui a **Narrativa está conforme** (a ordem e o tom dos itens já seguem o NAR-001), mas a **Organização está em desvio grave** — porque o IA-001 é o documento mais recente da cadeia e o header nunca foi reconstruído para refletir sua decisão central (navegação em duas camadas). Isso é consistente com a hipótese do RP-001: quanto mais recente o documento na pipeline, maior a chance de a implementação existente já ter divergido dele, porque a implementação é sempre anterior à documentação que a audita.

Também vale registrar uma diferença importante frente ao ACR-001: os desvios de Hero eram sobre **conteúdo/mensagem** (o que o texto diz), enquanto o desvio do Header é sobre **estrutura** (como os itens estão organizados). São instrumentos de coleta de evidência complementares — um ACR de conteúdo não teria pegado esse problema, e vice-versa.

## Recomendações (não implementadas nesta revisão)

1. Reestruturar `navItems` em duas camadas: navegação institucional (Company/Technology/Platform/Research/Documentation) e, dentro de "Documentation", os itens hoje soltos (Foundation, Architecture, Research, Roadmap).
2. Remover "Início" da lista de itens de menu — o logo/wordmark já cumpre esse papel de retorno à Home.
3. Mover "Contato" para fora do menu de conteúdo — CTA persistente (ex.: botão destacado no header, ou item de footer), não item de lista igual aos demais.
4. Antes de implementar 1-3, resolver a pendência do UXA-001 §1 (se públicos podem pular direto para qualquer etapa) — a resposta afeta diretamente se o menu deve ou não permitir acesso raso a "Documentation" sem passar por "Company"/"Technology".

## Referências

- [[NAR-001_Narrative_Architecture.md]]
- [[IA-001_Information_Architecture.md]]
- [[UXA-001_UX_Architecture.md]]
- [[VIS-001_Visual_Architecture.md]]
- [[ACR-001_Home_Hero.md]]
- [[../research/RP-001_Architectural_Transformation_Pipeline.md]]
- `src/components/layout/header.tsx`
- `src/lib/constants.ts`
