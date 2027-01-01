# Editorial decisions

## 2026-12-30 — Agent memory fidelity
Test selective inspection for recurring multimodal work instead of relying on coarse summaries for exact claims. Favor ordinary extraction for already-certified fields. No deployment recommendation without matched budget, correctness and cost checks. [Evidence record](https://ai-evidence-radar.louis-dupand.chatgpt.site/topic/agent-memory-fidelity).

## 2026-12-31 — KV-cache quantization
Treat memory capacity and actual latency as separate objectives. KV-Kashin warrants workload-specific testing, not replacing FP8 by default. Compare equal-batch and memory-limited load, cold and reused prefixes, and quality on hard retrieval; independent reproduction is still missing. [Published record](https://ai-evidence-radar.louis-dupand.chatgpt.site/topic/kv-cache-quantization).

## 2027-01-01 — MCP trust boundaries
Prefer supported patched versions, migrated persistent OAuth credentials, independently enforced session ownership, and capability allowlists. Do not treat CodeMode performance or a successful patch as proof of complete isolation. No independent deployment test. [Published record](https://ai-evidence-radar.louis-dupand.chatgpt.site/topic/mcp-trust-boundaries).
