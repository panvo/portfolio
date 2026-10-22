# Product Tour screenshots

Every module in the tour reads its screenshots from this folder by file name
(`<file>.webp`). The list lives in `src/content/profile.js` → `tourModules`
(and `caseStudy` → the three `shot:` entries). A missing file shows a feature
card built from the module's `highlights` instead of an empty frame.

## Adding or replacing a screenshot

1. Capture it from TestOps Hub with sample data only: no real client records,
   no internal table names (blank them out, as in `script-builder`).
2. Keep the original PNG in `shots-source/` at the repo root (git-ignored, never
   deployed).
3. Convert to **lossless** WebP so UI text stays pixel-sharp, with a lowercase
   kebab-case name, e.g. `cortex-evaluation.webp`.
4. Add `{ file, label }` to that module's `shots` list if it's a new view.

Landscape, roughly 1100–1450px wide, works best. Tall or narrow captures
(like `chat-bubbles`) are shown at their natural size, never upscaled.

The service worker loads these network-first, so a replaced file shows on the
next visit even though its URL doesn't change.

## Current set (45)

| Module | Files |
|---|---|
| Command Center | `home-overview`, `home-work-lifecycle` |
| Recent Work | `recent-work` |
| Cortex | `cortex-overview`, `cortex-ask`, `cortex-answer`, `cortex-insights`, `cortex-knowledge-base`, `cortex-evaluation` |
| Copilot Chat | `copilot-ask`, `copilot-answer`, `copilot-assistant-profile` |
| Test Case AI | `test-case-generator`, `test-case-reviewer` |
| Roadmap | `roadmap` |
| Test Studio | `test-studio-dashboard`, `test-studio-requirements-and-scenarios`, `test-studio-candidates`, `test-studio-extraction`, `test-studio-chat` |
| Design Tools | `decision-table-setup`, `decision-table-simulate`, `decision-table`, `ep-bva-setup`, `ep-bva-visualize`, `ep-bva-table`, `state-transition-model`, `state-transition-diagram`, `state-transition-table` |
| API Tester | `api-tester` |
| DB Workbench | `db-workbench` |
| Data Lab | `data-lab` |
| Script Builder | `script-builder` |
| QA Health | `qa-health` |
| Admin Console | `admin-console-overview`, `admin-console-ai-pricing` |
| Impact Watch | `impact-watch` |
| Trace Log | `trace-log` |
| Delivery Board | `delivery-board` |
| Resource Library | `resource-library` |
| My Workspace | `my-workspace` |
| Exchange | `exchange` |
| Messaging | `messaging`, `chat-bubbles`, `admin-messaging` |
