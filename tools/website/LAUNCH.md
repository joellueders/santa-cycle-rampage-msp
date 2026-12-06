# Current website workflow

The public `index.html`, `rebel.html`, and `press.html` contain edits outside the older shared generator. Edit those pages directly. Keep the schedule consistent across both homepage entry points, the press page, and the calendar download.

Run all current checks, without generating or overwriting pages:

    node tools/website/check.mjs

This checks the current public pages, local dependencies, navigation anchors, calendar formatting, retained Rebel design, media behavior and mocked email signup. It does not submit email addresses or verify external services.

Preview from the project root:

    node tools/website/preview.mjs

Open http://127.0.0.1:8786/.

## Seasonal rollover

The 2027 schedule and meetup are not yet announced. The older `prepare-pending-schedule.mjs` assumes the 2026 meetup and must not be used for the 2027 site without revision. Keep the homepage, press page, metadata and any future calendar download consistent.

# Older redesign tooling

`event-data.json`, `faq-data.json`, `build.mjs`, `prepare-release.mjs` and the other `verify*.mjs` scripts belong to the earlier shared redesign. Those verification scripts include superseded copy/layout expectations and expect generated preview files beside the source. They are not the current-site validation command. `verify-email.mjs` remains part of the current checks.

Do not use `prepare-release.mjs` to publish the recovered site: it generates replacement pages and would discard newer direct edits. `build.mjs` generates preview HTML under `tools/website/`, not the root public pages. Any future return to generated releases must first reconcile the recovered content with the shared source and update the older source checks.

No deployment is performed by the check or preview commands. Review the intended Git changes before publication.
