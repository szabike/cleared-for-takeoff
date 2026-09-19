# Cleared for Takeoff — Pilot Career — Building and editing

By **szabike**.

The player only needs the two prebuilt mod files. These instructions are for editing the mod.

## Requirements

- A local, legally installed Windows copy of The Sims 4. This build used 1.127.41.1030.
- Node.js 20 or later and pnpm or npm.
- Python 3.7 matching the game's script runtime for this game version. Set `PYTHON37` to its executable; otherwise the builder expects `tools/python37/python.exe`. Recheck the game runtime after patches.
- Enough temporary disk space for extracted tuning.

In the source directory:

```powershell
pnpm install --frozen-lockfile
$env:SIMS4_PATH = 'C:/Games/The Sims 4'
$env:PYTHON37 = 'C:/path/to/Python37/python.exe'
node tools/extract.cjs
node tools/extract-data.cjs 12893 12897 12859 24170 76227 100970 26463 106633 106681
node tools/build.cjs
node tools/validate.cjs
& $env:PYTHON37 tools/test-injector.py build/szabike_cleared_for_takeoff.py
node tools/guide.cjs
```

Extraction reads the local SimulationFullBuild0, SimulationDeltaBuild0, and SimulationPreload resources in that order. It never changes the game installation. The `reference` directory is intentionally excluded from the source download. Do not distribute that whole directory; it contains extracted game tuning.

## File map

- `source/branding.cjs`: mod title, creator credit, resource names, and stable identity seeds.
- `source/career.cjs`: ranks, salaries, schedules, skills, task names, buffs, social unlocks, descriptions.
- `source/cards.cjs`: all thirteen chance cards and their outcome tuning.
- `source/pilot_injector.py`: a chained game-loader hook attaching custom tasks to objects which already have matching vanilla affordances. It avoids duplicate injection.
- `tools/build.cjs`: vanilla templates, work tones, rewards, uniforms, server tuning, corresponding UI SimData, localization, and DBPF packaging.
- `tools/package-script.py`: Python 3.7 bytecode packaging.
- `tools/validate.cjs`: package integrity, custom reference graph, progression, schedules, economy/UI consistency, task counters, cards, strings, and social structure.
- `tools/test-injector.py`: mocked loader chaining, object matching, unrelated-object preservation, duplicate avoidance, and manager-type checks.
- `tools/guide.cjs`: regenerates both full design guides from the design and build data.

Resource names use `szabike_ClearedForTakeoff_`. Frozen numeric hash states in `source/branding.cjs` preserve the original beta’s tuning IDs, localization keys, and string-table instances. Preserve these states to avoid unnecessary save incompatibility. No EA tuning ID is overridden. New tuning references existing game animations, CAS generators, icons, objects, routing, and career systems.

All three tracks, fifteen levels, aspirations, objectives, buffs, task statistics, and other resources requiring UI data are packaged with corresponding SimData where applicable. English strings are provided in 22 locale slots.

## Runtime evidence

An ordinary source build runs static validation. Runtime evidence is optional. The initial live test used a temporary diagnostic loader, which is not part of the player mod or source distribution. Its report confirmed all 246 custom definitions loaded; the observed career panel showed the custom requirement and task.

If `build/runtime-probe.json` exists, validation additionally requires `build/runtime-evidence.json` with a matching `packageSha256`. This prevents stale runtime evidence from certifying a changed package. Regenerate actual evidence for a changed package; do not merely edit the recorded hash. The archived initial runtime capture is not bundled with source, so a fresh source build cannot claim that live check by default.

## Verification after changes

Run package and injector checks, then test in a separate save with the package and script together. Verify joining, all task surfaces and completion/reset, every promotion, both branch selectors, work tones, pay, overnight boundaries, PTO, leave-early, chance-card choices, moodlets, socials, rewards, different body-frame uniforms, and save/reload. Repeat on Base Game without other mods before claiming clean Base Game compatibility.

Tools: [Sims 4 Toolkit models](https://github.com/sims4toolkit/models), pinned through the lockfile. Tuning patterns were cross-checked against local game resources and [Zerbu's Mod Constructor 5](https://github.com/Zerbu/Mod-Constructor-5). Neither is a player runtime dependency. The project contains original text and tuning modifications referencing EA assets; EA assets remain EA's property.
