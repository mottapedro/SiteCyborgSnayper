# CEF-DOC-TYPES: Família Oficial de Documentos do Cyborg Enterprise Framework

## Status

Aceito

## Propósito

Formalizar os tipos de documento usados na documentação institucional e técnica de qualquer projeto sob o Cyborg Enterprise Framework (CEF), para que cada artefato tenha identidade, propósito e papel explícitos — tornando a documentação previsível, rastreável e escalável à medida que novos frameworks e produtos são incorporados ao ecossistema Cyborg.

Este documento é a fonte única da verdade para prefixos de documento. Nenhum novo prefixo deve ser adotado em nenhum projeto CEF sem antes ser registrado aqui.

## Tabela de prefixos

| Prefixo | Tipo | Finalidade | Pasta de origem |
| --- | --- | --- | --- |
| FS | Foundation Statement | Princípios permanentes da Foundation | `foundation/` |
| FG | Foundation Generation | Arquiteturas centrais geradas pela Foundation (ex.: tecnologias de base) | `foundation/` |
| RP | Research Paper | Pesquisa | `research/` |
| ADR | Architecture Decision Record | Decisões arquiteturais técnicas | `adr/` |
| ACR | Architecture Conformance Review | Auditoria de conformidade entre implementação real e a cadeia arquitetural documentada | `architecture/` |
| NAR | Narrative Architecture | Arquitetura narrativa institucional | `architecture/` |
| IA | Information Architecture | Arquitetura da informação | `architecture/` |
| CTA | Content Architecture | Taxonomia de conteúdo de segundo nível: tags, metadados, relacionamentos, busca | `architecture/` |
| UXA | User Experience Architecture | Arquitetura da experiência | `architecture/` |
| VIS | Visual Architecture | Arquitetura visual | `architecture/` |
| DS | Design System | Sistema de design (tokens, componentes) | `visual/` |
| SPEC | Specification | Especificações funcionais e técnicas | `specifications/` |
| BD | Brand DNA | DNA da marca | `brand/` |
| BA | Brand Archetypes | Arquétipos de marca | `brand/` |
| BP | Brand Principles | Princípios de marca | `brand/` |
| BV | Brand Voice | Voz da marca | `brand/` |
| BI | Brand Identity | Identidade visual da marca | `brand/` |

## Regras de uso

1. **Numeração sequencial e sem reuso** dentro de cada prefixo, mesmo que um documento seja depreciado ou substituído (ex.: `FS-003` nunca é reatribuído; uma revisão profunda vira `FS-003-v2` ou um novo `FS-00N` que referencia o anterior).
2. **Um prefixo, um propósito.** Se um documento não se encaixa claramente em nenhuma linha desta tabela, ele não deve receber um prefixo improvisado — este documento deve ser atualizado primeiro, com uma linha nova.
3. **Nome de arquivo:** `PREFIXO-NNN_Titulo_Em_Snake_Ou_Pascal_Case.md` (ex.: `NAR-001_Narrative_Architecture.md`, `FS-005_Cyborg_Technology.md`).
4. **Status obrigatório.** Todo documento regido por esta tabela deve declarar `## Status` logo após o título (ex.: Rascunho, Aceito, Depreciado).
5. **Cada tipo pertence a uma pasta de origem** (coluna acima), independentemente de outros documentos referenciarem ou citarem esse tipo a partir de pastas diferentes.
6. **Documentos ACR usam vocabulário de resultado fixo** por dimensão auditada: **Conformidade** (implementação corresponde ao documento), **Lacuna** (documento não cobre o caso, ou implementação não decidiu nada que contradiga), **Desvio** (implementação contradiz uma decisão já documentada). "Desvio" nunca deve ser suavizado para "lacuna" apenas para evitar registro de não-conformidade.
7. **Todo Desvio ou Lacuna em um ACR deve ser classificado por causa**, usando exatamente uma destas categorias: **Implementação** (código não seguiu a arquitetura já documentada), **Arquitetura** (o documento existe mas está insuficiente/ambíguo para o caso), **Governança** (o documento existe, é suficiente, mas não foi consultado no momento da decisão), **Evolução** (caso genuinamente novo, não previsto por nenhum documento). Isso é obrigatório porque a mesma palavra "gap" esconde causas raiz muito diferentes.

## Fora de escopo

- Esta tabela não define o conteúdo de nenhum documento individual, apenas sua identidade estrutural.
- Novos prefixos para disciplinas ainda não mapeadas (ex.: segurança, compliance, dados) devem ser propostos como adição a este documento antes de qualquer arquivo ser criado com esse prefixo.

## Referências

- [[architecture/NAR-001_Narrative_Architecture.md]] — primeiro documento a operar sob um prefixo (NAR) formalizado por este registro.
