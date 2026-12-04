# Changelog

## 2026-12-04

### UI
- Added shared `LabLayer` component: subtle grid background, monospace meta labels, crosshair section markers, scroll reveal, active-nav indicator and a coordinate readout.
- Switched Chinese homepage headings to a sans-serif stack (Noto Sans SC / Source Han Sans SC / PingFang / YaHei).
- Added Contact to sidebar navigation.
- Redesigned `ProjectHighlights` from boxed cards into a hairline-ruled list matching the Research and Notes sections.
- Unified design tokens (`src/styles/theme.css`) and added shared `SubpageHeader` across Notes, Note detail, Feedback, and Digital Twin pages (EN & ZH).
- Refined Chinese typography scale, weight, line-height, and color hierarchy; replaced harsh `#06c` links with unified `#2c527a` accent and aligned vertical rhythm across homepage sections.

## 2026-10-04

### Project Setup
- Created the Astro personal website project.
- Initialized the local Git repository.
- Installed project dependencies manually after the initial installation timed out.
- Started the local Astro development server.

### Design
- Established the website as a long-term personal research archive rather than a traditional résumé.
- Defined the main relationship as:
  - Research
  - Projects
  - Notes
  - Archive
- Reviewed personal homepage references including:
  - Jake Wharton
  - John Resig
  - Linus Torvalds
  - Complexity Zoo
- Reworked the homepage toward a denser two-column technical/research-oriented layout.
- Reduced decorative UI elements and large empty spaces.
- Introduced a left identity/navigation column and a content-focused right column.
- Made Projects the main visual content area.
## Feedback System — Supabase Integration

### Added
- Added a dedicated feedback page.
- Added nickname, page/section, device/platform, and message fields.
- Connected the feedback form to Supabase.
- Added PostgreSQL `feedback` table.
- Enabled Row Level Security (RLS).
- Added anonymous INSERT policy.

### Problem
The feedback form initially returned:

`404 PGRST125 — Invalid path specified in request URL`

The browser requested:

`/rest/v1/rest/v1/feedback`

### Diagnosis
The runtime Supabase URL contained `/rest/v1/`, while the Supabase JavaScript client automatically adds `/rest/v1`.

### Solution
Changed `PUBLIC_SUPABASE_URL` in `.env` from:

`https://tgyjdfssmpyopqlgnmky.supabase.co/rest/v1/`

to:

`https://tgyjdfssmpyopqlgnmky.supabase.co`

After restarting the Astro development server, the feedback submission worked successfully.
## 2026-11-02

- Added Chinese notes content, list/detail routes and feedback page; kept Chinese navigation within /zh/.
- Added standalone bilingual digital-twin demo pages with preset answers, suggested questions and clear-chat action. No AI API or message storage.
- Added small homepage links to the demo and fixed the English alias base path.

## 2026-11-02 — DeepSeek integration

- Added approved public persona context and a bounded DeepSeek Flash Edge Function (thinking disabled, no tools).
- Added atomic browser/IP/day/month quotas, HMAC identities and an emergency stop.
- Connected bilingual twin UI with bounded history, errors and quota messages. Backend must be deployed before frontend release.

## 2026-11-03

- Verified live DeepSeek Flash response after owner updated API secret; deployed bounded anonymous twin backend.
- Release includes Chinese/English real AI UI, 2-turn context, 300-character questions and 512-token outputs; server quotas remain 10/browser/day, 20/IP/day, 100/site/day and 1000/site/month.

## 2026-11-18

- Added bilingual project highlights for Xiangjian, Trace & Emergence Lab (in development), and the digital twin, with expandable descriptions.
- Linked Xiangjian to the supplied live workbench; replaced the empty project placeholder. Teaching plugins are excluded from the showcase.

## 2026-11-18 — Typography refinement

- Aligned English and Chinese note titles and content headings with the homepage serif display style; switched note body copy to the shared system sans-serif stack.
- Modestly increased homepage hero, introduction, and note preview text sizes, including mobile sizes. Preserved content, colors, and existing project cards.
