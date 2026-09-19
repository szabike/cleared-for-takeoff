# Cleared for Takeoff — Pilot Career

**By szabike · 0.1.0 playable beta**

Start with a clipboard. Finish with command of the skies.

A traditional rabbit-hole career for The Sims 4, with five shared ranks followed by five ranks in **Commercial Aviation** or **Cargo Aviation**. Each Sim follows a ten-level career; there are fifteen distinct ranks across both routes.

Includes seven preparation tasks, nine aviation socials, nine work tones, eight moodlets, thirteen chance cards with fifty-two written outcomes, promotion bonuses, vanilla object rewards, and overnight cargo schedules.

## Install

1. Close The Sims 4 before installing or replacing the mod.
2. Extract the download. Copy the **ClearedForTakeoff_PilotCareer** folder containing these two files into `Documents/Electronic Arts/The Sims 4/Mods`:
   - `ClearedForTakeoff_PilotCareer.package`
   - `ClearedForTakeoff_PilotCareer.ts4script`
3. Keep the script no more than one folder below Mods. Do not extract the `.ts4script` archive itself.
4. In Game Options → Other, enable **Custom Content and Mods** and **Script Mods Allowed**, then restart the game.
5. Select a Young Adult, Adult, or Elder and use **Find a Job → Pilot**. Build the skills shown in the career panel, complete the daily task, and attend work. Choose a branch when promoted from level 5 to level 6.

No XML Injector, other script library, custom furniture, clothing, animations, or textures are required. The mod targets Base Game assets and systems. A clean Base-Game-only session has not yet been tested.

## Daily preparation

Use the named **Pilot** task, rather than the ordinary vanilla action it resembles. Computer tasks reuse browsing animations; they represent planning and simulation exercises, not a flyable aircraft.

| Task | Where to look | Skill |
| --- | --- | --- |
| Study Flight Procedures | Computer interaction menu | Logic |
| Review Weather Reports | Computer interaction menu | Logic |
| Study Navigation Charts | Computer interaction menu | Logic |
| Practice Emergency Procedures | Computer interaction menu | Handiness |
| Review Cargo Manifests | Computer interaction menu | Handiness |
| Practice Passenger Announcements | Mirror interaction menu | Charisma |
| Maintain Pilot Fitness | Your Sim's jogging interaction menu | Fitness |

Menus may place these under the vanilla action's category or **More Choices**. Pilot employment is required. Computer and mirror sessions are tuned for 60 Sim minutes; jogging can require another outing to reach the full 60 minutes. The assigned task appears in the career panel. Progress is separate for each task and resets after a shift.

Friendly aviation socials unlock as the career advances. Work tones appear on the Sim's at-work controls. The game provides its normal job, branch-choice, promotion, notification, vacation, and career-panel interfaces.

## What is verified

Built against Windows game version **1.127.41.1030**, with Python 3.7 script bytecode. The original branding build loaded all **246 custom tuning definitions** in the game, and its career panel displayed the custom Logic requirement and Study Flight Procedures task. This renamed build preserves all resource IDs and gameplay data; it has not been relaunched for another live test. Package structure, references, branch progression, salaries, schedule/UI data, localization, and injector boundary behaviour passed automated checks.

This is a **playable beta**, not a completed ten-level play-through certification. Daily-task completion, actual shifts/pay/PTO, chance-card dialogs, both promotion routes, uniform appearance, save/reload, and a clean Base Game installation still need gameplay verification. See `VALIDATION.md` for the exact scope.

## Presentation

All physical and visual assets come from the game. Uniforms use existing work outfit generators, the career uses an existing space-themed icon, and rewards retain their original catalog names. There are no custom wings, aircraft models, bags, hats, or cockpit UI. The full guide identifies the substitutes and their unlocks.

All included text is English. The same English text is supplied in every supported localization slot to avoid missing string keys; this is not a translated release.

## Updating and removing

Remove the previous Pilot career package and script before installing this renamed version; do not run both copies together. Numeric resource IDs are preserved for save compatibility. The job is still named **Pilot** in Find a Job.

Keep only one copy of each file. Replace both together while the game is closed, then restart. Game patches may disable mods or require an update.

For an existing save, keep a separate backup or use **Save As** for an initial trial. To remove the mod cleanly, have employed Sims quit Pilot first, save that change in the save you intend to keep, close the game, and remove both files. Custom career progress and custom moodlets depend on the mod; earned vanilla objects and skills use the game's normal systems. Save/reload and removal have not been certified in this beta.

## Included documents

- `CAREER-GUIDE.html`: readable, printable full design, including all chance-card spoilers.
- `CAREER-GUIDE.md`: the same design in editable Markdown.
- `VALIDATION.md`: what was checked and what remains unverified.
- `validation.json`: machine-readable check results and package fingerprint.

The separate Source download contains the design data, injector, builder, and validation tools. It excludes game assets, extracted vanilla resources, third-party runtimes, user saves, and unrelated projects.

Original fan-made career by **szabike**. Not an official EA/Maxis product or endorsed by EA/Maxis.

## Source and development

The `source` folder contains the career design, chance cards, and interaction injector. The `tools` folder contains the builder and verification tools. See [BUILDING.md](BUILDING.md) for prerequisites and build instructions.

The repository excludes extracted game resources, installed dependencies, generated packages, and local diagnostic files. The supplied `.gitignore` keeps those files out of future commits.

I originally created this mod for my own gameplay, but decided to share it with the community. Updates will depend on my free time, so there is no fixed update schedule. Thank you for your patience, and I hope you enjoy it!
