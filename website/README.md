# AI Evidence Radar — v2 (Sol)

Fresh implementation from the sanitized v1 source archive. Existing project manifest, R2 binding, stable topic URLs, default editorial records and owner identity check are retained.

## Build / verify
Run `npm run build`, `npm run validate`, `npm test`. No dependencies to install. The single-file ESM Worker is emitted at `dist/server/index.js` alongside the existing hosting manifest. All six curated guides are bundled in that file. The test suite uses a fake R2 bucket with pagination and conditional writes.

## Hosting
Apply the source files to the existing Site checkout using the supported Sites workflow. Deploy only to the existing project and current public audience. Production state is external R2 and is unaffected by archive extraction. Keep the existing automation and its cadence. No new permissions or secrets are needed.

## Publishing
MCP list/read/publish retain their names, original eleven required fields and author check. The new optional research object permits a dossier to include a headline, task, review date, summary, baseline/challenger, sections, measurement rows, test and coverage gap. Source metadata in rich sections and measurements includes title, URL, type, edition and observed date. Old clients may send a brief update, preserving any stored extended research. Built-in research remains available when no rich override is stored. Conditional R2 updates reject concurrent conflicts and preserve stale-review rejection. Retry a conflict after reading the current record.

## Verification boundary
The managed preview relay failed readiness on port 4173. Local Worker integration tests exercise the actual deployed module entry point, search, all retained routes, new navigation, structural responsive rules and unauthorized writes with a fake R2 bucket. On the current live v1 Site, anonymous homepage, search and topic access returned 200, and an empty unauthenticated MCP publisher request returned 401. Visual mobile/desktop QA and production R2 persistence on v2 require the parent-controlled deployment and should be checked there.

Research review date: 2026-12-11. Six guides, 31 sections, 38 comparisons, 26 distinct linked source documents in the guides; additional release and ranking sources. Each comparison carries its source edition and observation date. Benchmarks are historical or dated snapshots, and source-specific limitations are shown.

## Interactive atlas

The atlas serves two six-island regions from the same Worker. The tables in worker/atlas.mjs map field names to publication categories. The first lesson in each island is also the interactive exhibit. Use stable IDs when extending worker/lessons.mjs and supply an experiment in worker/client.js with a matching chart in worker/diagrams.js. The list in worker/paths.mjs connects these lessons and research records. Research records remain independently updatable through the existing authenticated publisher.

## Audio guides

The short English explainers were written specifically for speech and rendered offline with Kokoro-82M v1.0, voice af_heart, at 0.98 speed. Original model at https://huggingface.co/hexgrad/Kokoro-82M and ONNX runtime at https://github.com/thewh1teagle/kokoro-onnx. No inference service is required at playback. The committed files contain audio and transcripts only. The client requests individual compressed WebM Opus recordings on demand and uses browser voices for article text. New publication records without recordings can still use the article reader.

Each basename under worker/audio/ matches a topic or lesson ID. When a lesson changes materially, review its recording, replace both the WebM and its JSON transcript and keep times in seconds. Run node scripts/check-audio.mjs with FFmpeg and ffprobe installed to decode the recordings and validate timing. Regenerate the bundle before running the Worker tests.

## Authoring and review

Read [AGENTS.md](AGENTS.md) before adding topics, evidence, experiments, map objects or quizzes. It covers both source changes and the public dossier schema.
