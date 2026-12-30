# Independent acceptance and release gate — pass 2

30 December 2026 UTC. Second native reviewer independently evaluated implementation a8b90ff4806049a801262abbb57317a67a463fcc with the V12 bundle and all 17 public snapshot fixtures.

- 452 nodes, 872 edges, 17 dossiers, 26 lessons; date-preserving bundled-guide fallback.
- Eight held-out positives: 6/8 first, 7/8 top five, 8/8 top eight, MRR 0.8021. Both negative/typo cases returned no match. Small local smoke evaluation, not a production benchmark or scientific superiority claim. No matched graph-augmentation-versus-lexical comparison yet; weak paraphrases remain.
- Depth two limit 12 produced 13 nodes including root and 15 edges, explicit truncation, valid endpoints. MCP structured + text output, route regression, authorization, malformed input, sanitization, hosted record replacements passed.
- Reviewer found invalid requests needlessly scanned catalog, excerpts omitted matched evidence, and nested same-day research revision could fail to alter dossier fingerprint. Follow-up validates before storage reads, positions a bounded excerpt around matched terms with truncation metadata, fingerprints allowlisted nested research fields. No production data writes.
- Finn independently built the exact native V12 checkout with changed files; 26/26 tests and artifact validation passed. All five positive numerical/exact smoke queries returned expected dossier in first eight; negative no match. Fixture 170 reads, zero writes across ten valid queries. Graph reconstructs on each valid request; catalog cap 200, scaling needs read cost/latency evaluation. Deterministic navigation graph and weighted lexical retrieval, not embedding or generative GraphRAG.
- Original three MCP schemas intact; three new read-only tools are additive. Existing R2 binding and deployment manifest retained; release only via native Sites if safe.
