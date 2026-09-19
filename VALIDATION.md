# Validation — Cleared for Takeoff — Pilot Career

By **szabike** · Version 0.1.0

**Status: playable beta. Renamed package checks passed. The original branding build passed loader checks; full gameplay play-through is not complete.**

Date: 19 September 2026. Game: Windows 1.127.41.1030. Script runtime: Python 3.7.

## Confirmed

- The package round-trips through Sims 4 Toolkit, with 359 unique resources and 246 custom tuning definitions.
- Custom numeric references resolve, and no custom tuning ID overrides an EA tuning ID.
- Five shared levels lead to two five-level branches. Promotion skills match the design.
- Salaries, schedules, titles, objectives, and PTO fields agree between gameplay tuning and UI SimData. All Cargo schedules cross midnight.
- Seven independent preparation counters and reset actions are present.
- Thirteen cards contain 26 choices and 52 complete outcome narratives, with coverage across all ranks.
- Twenty-two localization tables contain the same 294 English strings.
- Nine socials use native outcome actions and career availability tests.
- The injector's mocked tests check loader chaining, matching objects, unchanged unrelated objects, repeat-injection safety, and object-manager filtering.
- In the original branding build, the actual game loader returned **246 of 246** custom tuning definitions. It resolved the career graph, native pay/PTO values, and task metric references.
- In that original live test, the career panel displayed **Reach Level 2 Logic** and **Study Flight Procedures**.
- The renamed installed files match the new build. All resource IDs and gameplay data were compared with the original package, allowing only tuning names to change. The renamed build has not been relaunched for another live test.

## Not yet verified through gameplay

- Finding/joining from a fresh job-menu session and complete promotion paths through both branches.
- Daily-task menu placement, execution, skill gain, completion, and reset after a shift.
- Full daytime/overnight shifts, actual wages, PTO accrual/use, leave-early, and overmax raises.
- Chance-card dialog timing, both choices, and live effects.
- Social-menu availability and effects; reward object delivery.
- Uniform appearance across body frames.
- New-save and existing-save reload, quitting/removal, and a clean Base-Game-only session.
- Broad compatibility with other mods or future game patches.

The original live test ran with the user's existing packs and mods. Automated game inputs were unreliable, so it does not establish the unverified items above. The user confirmed the session was paused. The assistant issued no save command and did not intentionally overwrite a save. No claim is made about automatic save behaviour from the game's other installed mods.

The temporary diagnostic probe is excluded from the player download and removed from the installed mod folder. The actual player mod contains only its package and interaction injector.

## Fingerprint and reproducibility

Package SHA-256:

`51c4848564d0267f9ce253f93f714a9ecde42e49ba48c3363f6e2a21130f848b`

See `validation.json` for automated check results. Runtime checks require matching package evidence, preventing an old loader report from certifying a changed package. The source download includes build and static-validation instructions; it does not include extracted EA tuning or a pre-populated live-test result.

## Suggested next play test

Use a separate test save. Start with only this mod on Base Game, join Pilot, complete each task on a normal vanilla object, and check the preparation counter before and after work. Progress through both branches with separate Sims, including the overnight shifts. Check every tone and chance-card outcome, rewards and uniforms, then save/reload and quit/remove the mod. Repeat with other mods only after this clean baseline passes.
