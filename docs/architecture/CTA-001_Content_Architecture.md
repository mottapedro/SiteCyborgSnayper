# CTA-001: Content Architecture

## Status

Rascunho — esqueleto. Documento identificado como necessário a partir do IA-001, ainda sem conteúdo além da estrutura.

## Contexto

O IA-001 ([[IA-001_Information_Architecture.md]]) resolveu a taxonomia de **primeiro nível**: categoria de conteúdo ↔ pasta de `docs/` ↔ página do site (seção 6, "Taxonomia"). Isso é suficiente enquanto cada categoria tem no máximo uma página estática.

Esse modelo para de ser suficiente assim que uma categoria passa a ter múltiplos itens dentro dela — o caso mais óbvio hoje é o **Blog** (múltiplos posts) e, no médio prazo, **Research** (múltiplos papers/evidências). Nesse momento, perguntas como "quais posts falam de X", "como um post referencia um princípio da Foundation", ou "como alguém busca conteúdo por tema" deixam de ter resposta no IA-001.

Este documento existe para resolver essas perguntas antes que o Blog ou o Research cresçam sem uma estrutura de conteúdo definida.

## Objetivo

Definir como itens de conteúdo individuais (posts, papers, futuras entradas de qualquer categoria multi-item) são categorizados, relacionados entre si e com a documentação interna, e tornados descobríveis por busca — sem contradizer a taxonomia de primeiro nível já definida no IA-001.

## 1. Categorias

_A preencher. Herdadas do IA-001 (seção 6) como categorias-pai; aqui se define se cada uma permite subcategorias e quais._

## 2. Tags

_A preencher. Vocabulário controlado (não livre) para evitar fragmentação — ex.: um post não pode inventar uma tag nova sem ela ser adicionada a esta lista primeiro, mesmo princípio de "um prefixo, um propósito" do CEF-DOC-TYPES aplicado a tags._

## 3. Taxonomia (hierarquia)

_A preencher. Estrutura categoria → subcategoria → tag, se houver mais de um nível abaixo das categorias do IA-001._

## 4. Relacionamentos entre conteúdos

_A preencher. Regras de cross-link: por exemplo, todo post de Blog que menciona um princípio deve linkar ao documento Foundation/EBOS correspondente (consistente com o invariante narrativo "toda afirmação deve ser sustentada por documentação rastreável", NAR-001)._

## 5. Metadados

_A preencher. Campos obrigatórios por tipo de conteúdo (ex.: post de blog: data, autor, categoria, tags, documento(s) referenciado(s); paper de research: autores, data, método, link para dado bruto se houver)._

## 6. Busca

_A preencher. Se e como o conteúdo é indexado para busca no site — depende de decisão de produto (ex.: busca client-side simples vs. serviço dedicado), portanto fora do escopo puramente arquitetural deste documento até essa decisão existir em um ADR ou SPEC dedicado._

## Fora de escopo

- Taxonomia de primeiro nível (categoria ↔ pasta ↔ página) — já definida em **IA-001**.
- Implementação técnica de busca ou de um CMS — candidata a **ADR** ou **SPEC** dedicado, não a este documento.
- Wireframes de como tags/categorias aparecem visualmente — tratados em **UXA-001** e **VIS-001**.

## Decisões derivadas

_Preencher à medida que este documento gerar ADRs, specs ou mudanças concretas._

## Referências

- [[IA-001_Information_Architecture.md]]
- [[NAR-001_Narrative_Architecture.md]]
- [[../foundation/CEF-DOC-TYPES.md]]
