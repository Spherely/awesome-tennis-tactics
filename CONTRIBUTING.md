# Contributing to Awesome Tennis Tactics

Thank you for helping grow the open-source tennis tactics knowledge base! Coaches, club players, and analysts are welcome to submit new singles or doubles patterns, refine shot descriptions, or improve translations.

## Two Ways to Contribute

### Option 1: Submit a Tactic via GitHub Issue (Fastest)
1. Open **New Issue → [Submit a Tennis Tactic](.github/ISSUE_TEMPLATE/submit-tactic.yml)**.
2. Fill in the situation trigger ("When to Use"), shot sequence, coaching cautions, and optional inspiration reference.
3. Accepted submissions are structured into `data/tactics.json`, turned into vector court diagrams, and linked to interactive 3D playback on [playspherely.com/tactics/](https://www.playspherely.com/tactics/).

### Option 2: Submit a Pull Request Directly
1. Fork this repository and edit or add a tactic JSON following `schema/tactic.schema.json` and [ITF Court Geometry & Coordinate Reference](docs/court-geometry-reference.md).
2. Keep every tactic honest about **real match assumptions & boundaries** (never claim a tactic guarantees winning the point).
3. Regenerate SVG diagrams & multi-language READMEs and validate locally:
   ```bash
   node scripts/generate-svgs.mjs
   node scripts/generate-readmes.mjs
   node scripts/validate.mjs
   ```
4. Open a PR summarizing the pattern and court positioning mechanics.

## Licensing
- Tactic data, court SVGs, docs, and READMEs are shared under **CC BY 4.0** (`LICENSE`).
- Schemas, generators, and agent skills are shared under **MIT** (`LICENSE-CODE`).
- By contributing, you agree to license your submission under these respective terms and avoid uploading any proprietary third-party datasets or restrictive copyleft (SA) media files into this repository.
