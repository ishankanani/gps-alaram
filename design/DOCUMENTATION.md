# StopWake: UI design documentation

Course: Designing User Interfaces (Dennis Belzner), Winter 2026/27.
Deliverables covered here: concept, design system, prototype, user tests, AI logbook.

## 1. Project overview

**StopWake** is a GPS alarm for public transport. You choose a stop, and the phone wakes you about two minutes (or 300 m) before you arrive, so you can fall asleep on the train or bus.

**Problem:** people who ride transit often miss their stop when they fall asleep, or when the announcements are unclear or the phone is on silent.

**Concept in one sentence:** StopWake wakes you before your stop, even if you fall asleep on the train, and it rings even on silent.

**Target users:** commuters and occasional riders of trains, S-Bahn, U-Bahn, trams and buses who want to rest on the journey.

## 2. Research

> **To fill in before submission:** the research from the earlier sessions is not stored in this repository.
> Add: the 5+ interviews (guide, participant codes P1–P5, key quotes), the insights, personas, the user journey, and a note on where the AI was wrong (session 13.11, "where was AI wrong?").

Research questions that the design answers:
- When do riders miss their stop, and why? (sleep, silent phone, unfamiliar station, unclear announcements)
- How much do riders trust an app that rings on its own?
- Time or distance: which do riders understand when deciding how early to wake?

## 3. Concept and information architecture

Five tabs and onboarding:

| Area | Screens | Purpose |
|---|---|---|
| Onboarding | onboarding-1, onboarding-2, permissions, setup | Explain the alarm, ask for the 3 required permissions |
| Map (home) | map, map-europe, search, stop, stop-demo | Find a stop and set the alarm |
| Trip | trip, trip-end, alarm, arrived | Follow the journey, ring, feedback |
| Saved | saved, saved-empty | Favourite and recent stops |
| Activity | activity, trip-detail | Trip history and statistics |
| Account & settings | account, sign-in, sign-up, settings, language, alarm-defaults, countries, offline, help, legal, about | Preferences, support and legal |

The full flow table is in `design/FLOWS.md`. The FigJam diagram is at https://www.figma.com/board/3v3UC9nx6IVEbLEcHwqBiJ.

**Main flow:** Map → choose a stop → Start alarm → Trip → alarm rings → I'm awake → Arrived → feedback → Map.

## 4. Design principles

1. **Glanceable:** one big number (minutes or km) and one main action per screen.
2. **Trust:** the app says what it will do ("Rings about 2 min before you arrive") and shows the GPS quality.
3. **Calm until it matters:** a quiet UI while riding. The alarm is the only loud, full-screen moment.
4. **Works half-asleep:** large tap targets, main buttons at the bottom, no gestures needed.

## 5. Design system

Figma file: https://www.figma.com/design/JGCrZwqOZfiGPSFu2nQZQ8 (page **Design System**).

**Colour** (variables, two collections so Light and Dark can be switched):
- `Color · Light` and `Color · Dark`, 47 variables each: surfaces, text, primary (indigo `#4146D8`), accent (amber `#FFB020`, used for the alarm), success, warning, danger, map colours.
- Dark mode uses the same variable names with dark values (`#0B0F16` background, `#8E94FF` primary).

**Type:** Inter, 13 text styles: display, titleL/M/S, bodyL/M/S, labelL/M/S, numXL/L/M (for big numbers).

**Spacing and shape:** 4-point grid (`space/xs` 4 to `space/2xl` 32). Corner radius `radius/s` 8 to `radius/pill`.

**Components** (each with states where relevant):

| Component | States / variants |
|---|---|
| Button | Primary, Secondary, Danger, Ghost, Accent, Outline, Outline danger × Default / Pressed / Disabled |
| Switch | On / Off |
| Text field | Default / Focus / Error |
| Pill (time chips) | Default / Selected |
| Segmented control | Time / Distance; Mini segmented (2 or 3 options) |
| Line badge | ICE, IC, RE, S, U |
| Stop avatar | Train, S-Bahn, U-Bahn |
| Stat tile, Info card, Sheet handle | — |
| Top bar, Large title, Section header | — |
| List row | 9 right-hand styles (chevron, radio on/off, value, badge, download, Allow, check, none) |
| Tab bar | Active: Map / Saved / Activity / Account |
| Status bar | Dark text / Light text |
| Map canvas | Browse / Destination / Trip × Light / Dark |
| Icon set | 40 icons, 24 px, 2 px stroke |

**Accessibility:** contrast was computed from the variable values (WCAG 2.1). All 8 checked text/background pairs pass AA in light and dark; 3 reach AAA. Tap targets: primary buttons 56 px high, list rows 56 px or more, tab items 72 × 60 px.

Colour and text values are also in `design/figma/tokens.json` (Tokens Studio format).

## 6. Prototype

- **Figma prototype:** page **App (components)**, 28 screens plus 5 dark-mode screens, 66 tap links and 15 back arrows. Press Present (▶) and choose a start:
  - *Full app tour (first launch)*: onboarding
  - *Core flow: set alarm → arrived*
  - *Account & settings*
  - *Core flow · Dark mode*
- **HTML prototype:** `design/prototype/index.html` (a single file, 28 screens, hash routes such as `#/stop`). Published at https://claude.ai/artifact/FHzZ4GPbCQuAbFctEJe7hR (private until shared).
- **Archive:** the first imported draft is kept on the page "Cover, Notes & Archive" for the process documentation.

**Interactions:** the trip moves to the alarm after 4 seconds (in the prototype, this stands in for arriving at the stop). Dialogs (demo ride, end trip) appear over a 48 % scrim.

## 7. User tests

Plan and five use cases: `design/user-tests/use-cases.md`.

Tests run with 3–5 riders after the 18.12 prototype review:
- UC1 Set an alarm for a stop
- UC2 Follow the trip and end it safely
- UC3 Respond to the alarm half-asleep
- UC4 First-time setup and permissions
- UC5 Change the alarm style and units

> **To fill in after the tests:** participants (P1–P5), success rate per task, the top 2 problems per task with screenshots, and the change made in Figma.

## 8. Changes after testing

> To fill in: the changes made after the user tests and the reason for each.

## 9. AI logbook

Use this for every AI-assisted step. The course asks for an honest record of where the AI helped and where it was wrong.

| Date | Task | What the AI did | What I checked or changed | Where the AI was wrong or weak |
|---|---|---|---|---|
| 13.11 | Research synthesis | | | |
| 20.11 | Concept variants & flows | Generated the flow table and FigJam diagram | Checked the flows against the screens | |
| 27.11 | Design system | Built tokens, variables, components in Figma | Checked contrast and component states | The first pass used the wrong pressed colours; I added the missing variables |
| 11.12 | Prototype v1 & studio feedback | Built the screens in Figma from components | | |
| 18.12 | User test plan | Wrote five use cases | | |

## 10. Reflection

> To write at the end: what worked in the design, what the research changed, how the AI helped and where you overruled it, and what you would do next.

## 11. Repository map

| Path | Contents |
|---|---|
| `design/DOCUMENTATION.md` | this file |
| `design/FLOWS.md` | flow table and diagram |
| `design/figma/README.md` | how to open and use the Figma files, Tokens Studio import |
| `design/figma/tokens.json` | design tokens (light and dark) |
| `design/figma/screens/` | SVG and PNG exports of the 28 screens |
| `design/prototype/index.html` | clickable HTML prototype |
| `design/user-tests/use-cases.md` | user test plan and five use cases |
