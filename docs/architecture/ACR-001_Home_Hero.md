# ACR-001: Home Hero — Architecture Conformance Review

## Status

Concluído — primeira revisão de conformidade (ver [[../foundation/CEF-DOC-TYPES.md]] regra 6 para vocabulário de resultado).

## Artefato auditado

`src/app/page.tsx` — seções Hero, Principles e CTA da Home (linhas 32-109, lidas integralmente para esta revisão).

## Resultado por dimensão

| Dimensão | Origem | Resultado | Causa | Evidência |
| --- | --- | --- | --- | --- |
| Fundação institucional | FS-005 / FG-001 | **Lacuna** | Evolução | Hero não menciona "Cyborg Tecnologia" nem OCE — mas ambos ainda são "proposta a validar", não institucionalizados. Não é desvio: não se pode implementar o que ainda não foi aceito. |
| Narrativa | NAR-001 | **Desvio** | Implementação | H1 é `"Cyborg Snayper Universal"` e o parágrafo seguinte já diz `"...em mercados financeiros"` na primeira frase. Isso contradiz diretamente o Princípio de Inversão (empresa → problema → tecnologia → produto) e o Invariante Narrativo 4 ("mercados financeiros são apresentados como aplicação, nunca como identidade"). A Home hoje abre pelo produto e pelo domínio, não pela empresa. O Hero foi escrito antes de o NAR-001 existir — é implementação a atualizar, não o documento. |
| Organização | IA-001 | **Desvio** | Implementação | O segundo CTA do Hero (`"Arquitetura"`, linha 52-54) linka direto para `/architecture`, pulando `Company` e `Technology` no Mapa de Descoberta (IA-001 §4: `Home → Company → Technology → Platform → Research → Documentation`). Não há, na Home, nenhum caminho para "Company"/Manifesto como primeiro destino privilegiado — os dois CTAs (Manifesto, Arquitetura) têm peso visual idêntico, sem hierarquia entre eles. Mesma causa cronológica da Narrativa: código anterior ao IA-001. |
| Conteúdo | CTA-001 | **N/A** | — | CTA-001 rege taxonomia de conteúdo multi-item (posts, papers). A Home estática não é um item de conteúdo categorizável — dimensão não se aplica a este artefato. |
| Jornada | UXA-001 | **Desvio** | Implementação | UXA-001 §2 define a Camada 1 da Home como "Frase institucional (NAR-001) + quem é a Cyborg". O Hero atual não contém a frase institucional do NAR-001 nem menciona "quem é a Cyborg" — vai direto para o nome do produto e sua função. A camada 1 real implementada é "o que o produto faz", não "quem somos". |
| Linguagem Visual | VIS-001 | **Conformidade** | — | Nenhuma cor vibrante, ícone militar/bélico ou efeito dramático — ícones usados (`Eye`, `Brain`, `BarChart3`, `Shield` do lucide-react) são neutros/científicos, consistentes com VIS-001 §2 (neutralidade como arquétipo) e BI-001 ("evitar miras, armas, balas"). |
| Componentes | DS-001 | **Lacuna** | Governança | A grade de "Princípios" (linhas 70-85) reimplementa um card manualmente (`rounded-lg border p-6`) em vez de reutilizar o componente `Card` já existente em `src/components/ui/card.tsx` (`rounded-xl border bg-card shadow`). O componente já existia quando esse trecho foi escrito — não é caso novo (não é "Evolução"), é reuso que não foi consultado. |
| Identidade | BD-001/BA-001/BP-001/BV-001/BI-001 | **Conformidade com ressalva** | — | Os 4 princípios exibidos (Observação, Compreensão, Decisão, Confiança) mapeiam diretamente à essência do BD-001 ("observar, compreender, decidir") e a valores declarados (Precisão, Observação, Confiança). Tom do copy é consistente com BV-001 (claro, direto, sem hipérbole). Ressalva: ao abrir com "mercados financeiros" tão cedo, a Home corre o risco de ativar a leitura de "ferramenta de trading" que o BA-001 explicitamente rejeita ("não somos uma arma financeira") — o mesmo problema já registrado na dimensão Narrativa. |

## Matriz-resumo

| Artefato | Foundation | NAR | IA | CTA | UXA | VIS | DS | Brand | Resultado geral |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Home Hero | Lacuna | **Desvio** | **Desvio** | N/A | **Desvio** | Conforme | Lacuna | Conforme (ressalva) | **Não conforme — 3 desvios** |

## Interpretação

Os três desvios (Narrativa, Organização, Jornada) são, na prática, **a mesma causa raiz**: o Hero foi escrito antes de o NAR-001 e o IA-001 existirem, seguindo a ordem "produto primeiro" que é o padrão de mercado — exatamente o padrão que o Princípio de Inversão do NAR-001 foi desenhado para evitar. Isso não é uma falha de execução; é a evidência esperada de que a documentação foi criada depois do código, e agora expõe o ponto exato onde os dois divergem.

Isso é, também, a primeira evidência concreta a favor do RP-001: a arquitetura documentada foi capaz de detectar e explicar precisamente uma decisão de implementação que precisa mudar, com rastreabilidade até o documento e a seção exata. Isso é o "de qual documento esta decisão deriva?" funcionando na prática — só que a resposta, aqui, é "nenhum documento vigente; a implementação é anterior a eles".

## Recomendações (não implementadas nesta revisão)

_Esta revisão é apenas diagnóstica — nenhuma mudança de código foi feita. Ações possíveis, para decisão humana antes de qualquer implementação:_

1. Reescrever H1/subtítulo do Hero para abrir pela empresa (ou, na ausência de FS-005 aceito, por uma frase neutra de propósito) antes de nomear o produto ou o domínio "mercados financeiros".
2. Diferenciar hierarquia visual entre os dois CTAs do Hero — um primário (Manifesto/Company), um secundário — em vez de pesos iguais.
3. Avaliar se "Arquitetura" deveria mesmo ser CTA direto do Hero, ou se deveria vir depois de Manifesto/Foundation no fluxo, conforme IA-001 §4.
4. Substituir a grade de "Princípios" para usar o componente `Card` existente em vez de markup duplicado.

## Referências

- [[NAR-001_Narrative_Architecture.md]]
- [[IA-001_Information_Architecture.md]]
- [[UXA-001_UX_Architecture.md]]
- [[VIS-001_Visual_Architecture.md]]
- [[../research/RP-001_Architectural_Transformation_Pipeline.md]]
- `src/app/page.tsx`
- `src/components/ui/card.tsx`
