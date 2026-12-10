# StopWake user flows (prototype)

Prototype: `design/prototype/index.html`. Every screen opens directly at `#/<screen-id>`.

## Flow table

| # | Flow | From screen | Action (element) | To screen |
|---|---|---|---|---|
| 1 | First launch | `onboarding-1` | Continue | `onboarding-2` |
| 1 | First launch | `onboarding-1` | Language chip "English" | `language` |
| 1 | First launch | `onboarding-1` / `onboarding-2` | Skip | `permissions` |
| 1 | First launch | `onboarding-2` | Set up StopWake | `permissions` |
| 1 | First launch | `permissions` | Allow access | `setup` |
| 1 | First launch | `permissions` | Not now | `map` |
| 1 | First launch | `setup` | Allow / Turn on / Open settings (per row) | `setup` (row turns green, progress grows) |
| 1 | First launch | `setup` | Continue (enabled when the 3 required rows are done) | `map` |
| 1 | First launch | `setup` | Not now | `map` |
| 2 | Set an alarm | `map` | Search field "Where are you going?" | `search` |
| 2 | Set an alarm | `map` | Favourite chip / nearby or recent row | `stop` |
| 2 | Set an alarm | `map` | Locate button | `map-europe` (zoomed out) |
| 2 | Set an alarm | `map-europe` | Locate button | `map` |
| 2 | Set an alarm | `search` | Type "München" or tap chip "München Hbf" | `search` (results) |
| 2 | Set an alarm | `search` | Result row "München Hbf" | `stop` |
| 2 | Set an alarm | `search` | Back | `map` |
| 2 | Set an alarm | `stop` | Time / Distance segment, 1/2/3/5/10/15 min chips | `stop` (rule text updates) |
| 2 | Set an alarm | `stop` | Alarm options row | `stop` (expanded: wake style, volume, demo) |
| 2 | Set an alarm | `stop` | Star | `stop` (toast "Saved to favourites") |
| 2 | Set an alarm | `stop` | Try a demo ride | `stop-demo` (dialog) |
| 2 | Set an alarm | `stop` | Close (×) | `map` |
| 2 | Set an alarm | `stop` / `stop-demo` | Start alarm / Start demo | `trip` |
| 3 | Trip → alarm → arrived | `trip` | End trip | `trip-end` (dialog) |
| 3 | Trip → alarm → arrived | `trip-end` | Keep going | `trip` |
| 3 | Trip → alarm → arrived | `trip-end` | End trip | `map` |
| 3 | Trip → alarm → arrived | `trip` | "Prototype: skip ahead 4 min" | `alarm` |
| 3 | Trip → alarm → arrived | `alarm` | Snooze 1 min | `alarm` (toast) |
| 3 | Trip → alarm → arrived | `alarm` | I'm awake | `arrived` |
| 3 | Trip → alarm → arrived | `arrived` | Too early / Right time / Too late | `arrived` (thanks text) |
| 3 | Trip → alarm → arrived | `arrived` | Done | `map` |
| 4 | Saved | tab bar | Saved | `saved` (or `saved-empty`) |
| 4 | Saved | `saved` | Edit / Done, trash icon | `saved` (edit mode; removing all → empty state) |
| 4 | Saved | `saved` | Favourite row | `stop` |
| 4 | Saved | `saved-empty` | Find a stop | `map` |
| 5 | Activity | tab bar | Activity | `activity` |
| 5 | Activity | `activity` | Trip card | `trip-detail` |
| 5 | Activity | `trip-detail` | Ride here again | `stop` |
| 5 | Activity | `trip-detail` | Back | `activity` |
| 6 | Settings | `account` | Settings | `settings` |
| 6 | Settings | `settings` | Language / Alarm defaults / Permissions / Countries / Offline map / Help / Legal / About | `language` / `alarm-defaults` / `setup` / `countries` / `offline` / `help` / `legal` / `about` |
| 6 | Settings | `settings` | Appearance System / Light / Dark | `settings` (theme switches) |
| 7 | Account | tab bar | Account | `account` |
| 7 | Account | `account` | Create account | `sign-up` |
| 7 | Account | `account` | Sign in | `sign-in` |
| 7 | Account | `sign-in` ↔ `sign-up` | "Create an account instead" / "Sign in instead" | other form |
| 7 | Account | `sign-in` / `sign-up` | Submit | `account` (signed-in profile card) |
| – | Tab bar (on `map`, `saved`, `activity`, `account`) | any tab | Map / Saved / Activity / Account | that tab (fade) |

## Diagram

```mermaid
flowchart LR
  subgraph First_launch[First launch]
    O1[onboarding-1] -->|Continue| O2[onboarding-2]
    O1 -->|Skip| PERM
    O2 -->|Set up StopWake| PERM[permissions]
    PERM -->|Allow access| SETUP[setup: Get ready]
    PERM -->|Not now| MAP
    SETUP -->|Continue| MAP
  end
  subgraph Set_alarm[Set an alarm]
    MAP[map] -->|Search field| SEARCH[search]
    MAP -->|Locate| EU[map-europe]
    EU -->|Locate| MAP
    SEARCH -->|München Hbf| STOP[stop sheet]
    MAP -->|Nearby / favourite| STOP
    STOP -->|Try a demo ride| DEMO[stop-demo]
    STOP -->|Close| MAP
  end
  subgraph Trip
    STOP -->|Start alarm| TRIP[trip]
    DEMO -->|Start demo| TRIP
    TRIP -->|End trip| END[trip-end dialog]
    END -->|Keep going| TRIP
    END -->|End trip| MAP
    TRIP -->|Skip ahead| ALARM[alarm]
    ALARM -->|I'm awake| ARR[arrived]
    ARR -->|Done| MAP
  end
  MAP -. tab .- SAVED[saved]
  MAP -. tab .- ACT[activity]
  MAP -. tab .- ACC[account]
  SAVED -->|row| STOP
  SAVED -->|remove all| SE[saved-empty]
  SE -->|Find a stop| MAP
  ACT -->|trip card| TD[trip-detail]
  TD -->|Ride here again| STOP
  ACC -->|Sign in| SI[sign-in]
  ACC -->|Create account| SU[sign-up]
  SI <--> SU
  SI -->|Sign in| ACC
  ACC -->|Settings| SET[settings]
  SET --> LANG[language]
  SET --> AD[alarm-defaults]
  SET --> CO[countries]
  SET --> OFF[offline]
  SET --> HELP[help]
  SET --> LEGAL[legal]
  SET --> ABOUT[about]
  SET -->|Permissions| SETUP
```
