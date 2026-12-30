# AI Evidence Radar

A source-linked AI research and learning field guide. [Visit the live website](https://ai-evidence-radar.louis-dupand.chatgpt.site).

- `website/`: versioned current website source, quiz bank, audio, UI and build scripts (101 original files; original production hosting binding excluded).
- `research/catalog.json`: 17 public dossiers.
- `research/snapshots/`: complete public records, including authored research/quiz extensions where available.
- `research/runs/`: dated source review and publication logs.
- `research/decisions.md`: editorial decisions.
- `ai-evidence-radar-v12-source.tar.gz`: same 101-file source archive; SHA-256 `38f9109978714900875a594808ebfadca92a12f3994c46db6d78efabeece6f0c`.

The native public site is independently hosted. Commits do not redeploy it or modify its database. Use a locally supplied hosting configuration for deployment; never commit credentials, private runtime settings or visitor data.

## Query the evidence

The public [Evidence search](https://ai-evidence-radar.louis-dupand.chatgpt.site/knowledge) is part of the site navigation. The current graph is derived from public dossiers and lessons on demand, not a separate mutable database. The versioned V12 tarball remains the original backup.

- [Search by method or identifier](https://ai-evidence-radar.louis-dupand.chatgpt.site/api/knowledge/search?query=agent-memory-fidelity&kind=dossier).
- [Read full evidence and citations](https://ai-evidence-radar.louis-dupand.chatgpt.site/api/knowledge/read?id=dossier:agent-memory-fidelity).
- [Traverse typed graph links](https://ai-evidence-radar.louis-dupand.chatgpt.site/api/knowledge/neighbors?id=dossier:graph-rag&depth=2&limit=12).

The JSON API is public and read-only. The authenticated MCP transport at `/mcp` advertises `search_radar_knowledge`, `read_radar_knowledge`, and `neighbors_radar_knowledge`; MCP responses include structured data and serialized JSON. Search is deterministic exact/weighted lexical ranking; edges describe structure, citation and learning navigation, not causal proof. Embeddings, graph-augmented ranking, and large-catalog optimization require matched evaluation. See [independent acceptance results](research/architecture/knowledge-graph-acceptance-2026-12-30.md).

V14 native publication succeeded on 30 December 2026 UTC; application files were verified byte-for-byte against Git. The native R2 storage binding and visitor data were preserved. All 27 local tests passed. No Codex session was used.
