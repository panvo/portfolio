# Product Tour screenshots (drop-in)

Every module in the tour reads its screenshots from this folder by file name
(`<file>.webp`). The list lives in `src/content/profile.js` → `tourModules`.
Drop a file with the exact name and it appears — no code change. A missing file
shows a feature card built from the module's `highlights` instead of an empty
frame, and the "Enlarge" button hides itself.

## Waiting for a first screenshot

| File name               | Module            | What to capture |
|-------------------------|-------------------|-----------------|
| `roadmap.webp`          | Roadmap           | A learning path with a study guide open |
| `db-workbench.webp`     | DB Workbench      | A query or schema with the Oracle/MSSQL export |
| `data-lab.webp`         | Data Lab          | Generated or compared test data |
| `checklist-builder.webp`| Checklist Builder | A checklist with its INSERT script |
| `my-workspace.webp`     | My Workspace      | Members, activity and sync state |

## Already in place (refresh as the app changes)

`home-overview`, `home-work-lifecycle`, `recent-work`, `cortex-overview`, `cortex-ask`,
`cortex-answer`, `cortex-insights`, `cortex-knowledge-base`, `copilot-ask`,
`copilot-answer`, `copilot-answer-2`, `copilot-assistant-profile`,
`test-case-generator`, `test-case-reviewer`, `test-studio-dashboard`,
`test-studio-requirements-and-scenarios`, `test-studio-candidates`,
`test-studio-extraction`, `test-studio-chat`, `decision-table-setup`,
`decision-table-simulate`, `decision-table`, `EP-BVA-setup`, `EP-BVA-visualize`,
`EP-BVA-table`, `state-transition-model`, `state-transition-diagram`,
`state-transition-table`, `api-tester`, `qa-health`, `admin-console-overview`,
`admin-console-ai-pricing`, `impact-watch`, `tracelog`, `delivery-board`,
`resource-library`, `resource-library-document`, `resource-library-connections`,
`exchange`, `messaging`, `admin-messaging`.

## Tips for clean shots

- Use sample data only — no real client records.
- Landscape, roughly 16:10, ~1600px wide; export as WebP (quality ~82).
- Crop out the browser chrome; the tour draws its own frame.
- To add more views to a module, add `{ file, label }` entries to its `shots` list.
