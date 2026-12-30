# Independent knowledge-graph review — pass 1

30 December 2026 UTC. Native independent reviewer, not Codex Cloud.

## Recommendation
Derive a provenance-aware property graph from existing public records, combine exact/weighted lexical retrieval with bounded relationship expansion, and expose read-only MCP tools and JSON endpoints. Avoid a separate graph database or external embeddings until an equal-budget evaluation demonstrates benefit.

## Implementation findings
- `index(env,true)` is insufficient: brief dossiers return partial metadata and empty sources. Enumerate IDs and retrieve full dossiers, strip private revision history, allowlist public fields, and preserve the existing research fallback.
- Namespace IDs for dossiers, lessons, sources, evidence and measurements. Distinguish review date, source edition, observation date and content revision. Shared citations and curated lesson navigation do not imply scientific support.
- Separate illustrative calculations and quiz distractors from measured results. Do not invent empirical claims from prose.
- Search, read and bounded neighbors should expose original citations, scope, limitations, source locators, explicit unknown/truncation states and compact structured outputs. MCP should return structuredContent and serialized JSON for compatibility; read-only annotations do not grant authorization.
- Evaluate held-out exact identifiers, numerical queries, paraphrases, multi-hop questions, source lookup, unsupported premises, revision handling, access controls and oversized inputs. Compare lexical-only and graph expansion at equal output budgets, recording recall, citation validity, response bytes and latency. Add embeddings only on measured benefit.

## Evidence
- [WildGraphBench, Table 2](https://arxiv.org/html/2602.02053v1): single-fact/multi-fact scores differ by retrieval method; NaiveRAG 66.87%/35.08%, Microsoft global 56.52%/47.64%, HippoRAG2 71.51%/39.27%. Author-reported benchmark, not an evaluation on Radar.
- [Microsoft GraphRAG methods](https://microsoft.github.io/graphrag/index/methods/): extraction and community summarization are an additional cost; not justified at Radar's present scale without evaluation.
- [W3C PROV-O](https://www.w3.org/TR/prov-o/) for provenance semantics.
- [MCP tools specification](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) for structured read-only responses.

Pass 2 should independently challenge these choices, implement the verified approach, test it independently, and publish only via a supported safe deployment route.
