# Cleared for Takeoff — Pilot Career

**By szabike · Full career design · Version 0.1.0 playable beta · 19 September 2026**

Plumbob Air & Freight is hiring. Start with a clipboard, earn your wings, and choose whether your passengers prefer complimentary snacks or sturdy packing tape.

This guide describes the implemented tuning. Features marked unverified have not completed a live gameplay test. The career is fan-made and uses the game’s existing presentation and assets; it is not an official EA/Maxis release.

## Career at a glance

| Feature | Implementation |
| --- | --- |
| Career | Pilot · Plumbob Air & Freight |
| Eligibility | Young Adult, Adult, Elder; no entry skill or degree requirement |
| Progression | 5 shared ranks → choose Commercial or Cargo → 5 branch ranks |
| Workplace | Traditional rabbit hole; native Find a Job, promotion, branch-choice, and career panels |
| Core skills | Logic and Fitness; Charisma for Commercial, Handiness for Cargo |
| Preparation | 7 named interactions on existing computers, mirrors, and the jogging menu |
| Story content | 13 chance cards, 26 choices, 52 result narratives; 8 moodlets; 9 socials |
| Vacation | 3 initial days, increasing accrual from 0.20 to 0.50 days per workday |
| Dependencies | Two mod files; no external injector, custom physical assets, or mandatory pack intended |
| Language | English, supplied in all 22 localization slots |
| Test baseline | Windows 1.127.41.1030; original branding build loaded all 246 definitions; full gameplay verification remains open |

## The everyday loop

Find Pilot in the normal job menu. Complete the current promotion skills, spend about an hour on the assigned preparation task, and attend scheduled work. Select a work tone while away to trade performance against learning, social time, fun, and post-shift mood. Chance-card decisions can change performance, household funds, and moodlets.

Promotion from Right-Seat Rising Star opens the native branch selector. Commercial favours passenger communication and command; Cargo favours systems knowledge, manifests, and overnight operations. Both routes reach level 10. Neither route includes active flying or a separate airport lot.

Promotion requirements below belong to the current rank: meet them before the next promotion. Performance also matters. A cash bonus is awarded on entering the listed rank, not each shift. Days are the days on which a shift starts; a cargo shift may finish the following morning. Weekly pay assumes every scheduled hour is paid, without bonuses or raises.

## Shared training path

| Lv | Role | Days | Hours | §/hour | §/week | Entry bonus | PTO/day |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Aviation Enthusiast | Mon, Tue, Wed, Thu, Fri | 08:00–14:00 | 24 | 720 | — | 0.20 |
| 2 | Ground Operations Assistant | Mon, Tue, Wed, Thu, Fri | 07:00–14:00 | 32 | 1120 | §250 | 0.20 |
| 3 | Flight School Student | Mon, Tue, Wed, Thu, Fri | 08:00–15:00 | 45 | 1575 | §450 | 0.20 |
| 4 | Newly Winged Pilot | Mon, Tue, Thu, Fri | 06:00–14:00 | 65 | 2080 | §750 | 0.25 |
| 5 | Right-Seat Rising Star | Mon, Tue, Thu, Fri | 06:00–14:00 | 95 | 3040 | §1100 | 0.25 |

| Lv | Required skills for next promotion | Daily task |
| --- | --- | --- |
| 1 | Logic 2 | Study Flight Procedures |
| 2 | Logic 3, Fitness 2 | Review Weather Reports |
| 3 | Logic 4, Fitness 3, Handiness 2 | Study Navigation Charts |
| 4 | Logic 5, Fitness 4, Handiness 3 | Practice Emergency Procedures |
| 5 | Logic 6, Fitness 5, Charisma 3, Handiness 3 | Maintain Pilot Fitness |

### 1. Aviation Enthusiast

The sky is calling. Unfortunately, so is the supervisor asking who laminated the lunch menu instead of the checklist. Every great pilot starts somewhere.

### 2. Ground Operations Assistant

Keep the departure board moving and the luggage going to the same destination as its owner. A clipboard is surprisingly powerful when held with confidence.

### 3. Flight School Student

Today: navigation, checklists, and remembering that the instructor is not a passenger who can be distracted with pretzels. The first solo flight is getting closer.

### 4. Newly Winged Pilot

The licence is official. The celebratory fridge magnet is optional. Short flights build experience, steady nerves, and a healthy respect for weather reports.

### 5. Right-Seat Rising Star

The captain handles command; the first officer handles everything the captain asks twice. One more promotion opens a choice: happy passengers or beautifully labelled freight.

## Commercial Aviation

| Lv | Role | Days | Hours | §/hour | §/week | Entry bonus | PTO/day |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 6 | Airline First Officer | Mon, Tue, Thu, Fri | 07:00–15:00 | 130 | 4160 | §1600 | 0.30 |
| 7 | Senior First Officer | Mon, Wed, Fri, Sat | 06:00–14:00 | 175 | 5600 | §2200 | 0.30 |
| 8 | Airline Captain | Tue, Thu, Sat | 08:00–17:00 | 240 | 6480 | §3000 | 0.40 |
| 9 | International Captain | Mon, Thu, Sat | 09:00–18:00 | 320 | 8640 | §4200 | 0.40 |
| 10 | Crown of the Skies | Tue, Fri | 10:00–19:00 | 425 | 7650 | §6500 | 0.50 |

| Lv | Required skills for next promotion | Daily task |
| --- | --- | --- |
| 6 | Logic 7, Fitness 5, Charisma 4 | Practice Passenger Announcements |
| 7 | Logic 8, Fitness 6, Charisma 5 | Review Weather Reports |
| 8 | Logic 9, Fitness 6, Charisma 7 | Practice Emergency Procedures |
| 9 | Logic 10, Fitness 7, Charisma 8 | Study Navigation Charts |
| 10 | Top rank | Practice Passenger Announcements |

### 6. Airline First Officer

Welcome aboard! Help fly regional services, support the cabin crew, and discover how many ways a passenger can misunderstand the word boarding.

### 7. Senior First Officer

Bigger aircraft. Busier routes. The same tiny cup of coffee. Junior crew now look to this Sim for calm answers and convincing estimates of arrival time.

### 8. Airline Captain

The left seat comes with authority, responsibility, and a remarkable number of forms. Make sound decisions, lead the crew, and let the passengers applaud the landing.

### 9. International Captain

Cross oceans, manage long-haul crews, and learn which hotel curtains can defeat the afternoon sun. Home is where the flight bag lands.

### 10. Crown of the Skies

The airline asks for this captain by name. Passengers occasionally do, too. A career built on judgement and smooth landings has reached cruising altitude.

## Cargo Aviation

| Lv | Role | Days | Hours | §/hour | §/week | Entry bonus | PTO/day |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 6 | Freight First Officer | Mon, Tue, Thu, Fri | 20:00–04:00 next day | 135 | 4320 | §1600 | 0.30 |
| 7 | Night Freight Pilot | Mon, Wed, Fri, Sat | 21:00–05:00 next day | 180 | 5760 | §2200 | 0.30 |
| 8 | Heavy Freight Captain | Tue, Thu, Sat | 20:00–05:00 next day | 245 | 6615 | §3000 | 0.40 |
| 9 | Intercontinental Cargo Captain | Mon, Thu, Sat | 19:00–04:00 next day | 330 | 8910 | §4200 | 0.40 |
| 10 | Global Freight Commander | Tue, Fri | 20:00–05:00 next day | 435 | 7830 | §6500 | 0.50 |

| Lv | Required skills for next promotion | Daily task |
| --- | --- | --- |
| 6 | Logic 7, Fitness 5, Handiness 4 | Review Cargo Manifests |
| 7 | Logic 8, Fitness 6, Handiness 5 | Review Weather Reports |
| 8 | Logic 9, Fitness 6, Handiness 7 | Review Cargo Manifests |
| 9 | Logic 10, Fitness 7, Handiness 8 | Practice Emergency Procedures |
| 10 | Top rank | Review Cargo Manifests |

### 6. Freight First Officer

The passengers are boxes, and none has asked for a window seat. Work with dispatch to move freight through the night, one carefully checked manifest at a time.

### 7. Night Freight Pilot

A midnight departure is just another morning meeting. Keep urgent shipments moving while the rest of the neighbourhood debates whether to go back to bed.

### 8. Heavy Freight Captain

Command a heavy freighter carrying everything from spare parts to an inexplicably urgent shipment of garden gnomes. Weight and balance are now a personal philosophy.

### 9. Intercontinental Cargo Captain

Long routes connect warehouses across the globe. A successful delivery depends on careful planning, a capable crew, and knowing when a delay is the right decision.

### 10. Global Freight Commander

If it absolutely has to arrive, dispatch calls this captain. Quiet competence, heavy aircraft, and a legendary ability to locate the one missing signature.

## Pay, performance, and time off

The shared route begins at §24/hour and rises to §95/hour. Commercial ends at §425/hour for two nine-hour shifts (§7,650/week); Cargo ends at §435/hour for two overnight nine-hour shifts (§7,830/week). Fewer senior workdays trade frequency for a high hourly rate.

Cumulative promotion cash on either route is §20,050. After level 10, native overmax progression is tuned to grant §1,000 and a §10/hour raise each time. These are standard career rewards, not guaranteed direct promotions from a chance card.

| Rank band | PTO accrued per workday | Initial balance |
| --- | --- | --- |
| 1–3 | 0.20 days | 3 days when joining |
| 4–5 | 0.25 days | — |
| 6–7 | 0.30 days | — |
| 8–9 | 0.40 days | — |
| 10 | 0.50 days | — |

Use the game’s normal vacation controls. Higher ranks accrue more leave per shift; the shorter senior workweek means this is not necessarily more leave per calendar week. There is no added block of vacation days on each promotion. PTO, pay, and overnight rollover are tuned through native systems but still need live verification.

Base performance tuning by level is 60, 50, 40, 30, 20, 15, 10, 8, 7, and 6. The missed-work penalty is 15. A completed assigned task contributes up to 20 through a linear 0–60 preparation counter; the game combines this with work time and tone multipliers. These values are tuning inputs, not a promise of an exact meter change every shift.

## Daily preparation tasks

| Task | Vanilla surface | Skill practised |
| --- | --- | --- |
| Study Flight Procedures | Computer | Logic |
| Review Weather Reports | Computer | Logic |
| Study Navigation Charts | Computer | Logic |
| Practice Emergency Procedures | Computer | Handiness |
| Maintain Pilot Fitness | Sim (jogging) | Fitness |
| Review Cargo Manifests | Computer | Handiness |
| Practice Passenger Announcements | Mirror | Charisma |

### Study Flight Procedures

Review the checklist before the checklist starts reviewing you.

### Review Weather Reports

Study forecasts and alternate airports. The clouds have declined to make an appointment.

### Study Navigation Charts

Plan the route and check the alternates. Follow the chart, not the suspiciously scenic shortcut.

### Practice Emergency Procedures

Rehearse system checks and emergency checklists using the operations computer.

### Maintain Pilot Fitness

Complete a preparation jog. Carrying the flight bag is not the entire exercise programme.

### Review Cargo Manifests

Check loading, restraint, and handling notes. The box marked THIS WAY UP would appreciate it.

### Practice Passenger Announcements

Rehearse calm, clear announcements. The mirror has already put its seat upright.

Each task has an independent 0–60 counter. Use the custom named interaction to advance it; ordinary Browse Web or Go Jogging is not substituted automatically. Only the assigned counter affects that rank’s daily task. All seven interactions require Pilot employment, so pilots may practise a different preparation skill if desired.

Computer and mirror tasks run for 60 Sim minutes unless interrupted. Jogging retains the game’s outdoor route; repeat it if the counter has not reached 60. The tasks add their counter and a small vanilla skill gain periodically. Completing a counter awards Perfect Flight Plan. Counters reset after work, with a native reset and explicit end-of-day reset loot. Leaving the career clears task progress.

Computer tasks use existing browsing animation and seating/routing; the emergency rehearsal and cargo paperwork build Handiness without requiring a repair object. Announcements reuse mirror speech practice. Fitness reuses normal jogging, with exercise needs changes. Menu placement inherits the vanilla interaction category and may require More Choices. Actual task progress and completion still need a live check.

## Work tones

| Tone | Performance multiplier | Skill / needs trade-off | Post-shift moodlet |
| --- | --- | --- | --- |
| Work Normally | 1.00× | Standard duty | — |
| Work Hard | 1.50× | Extra Fun drain | Rough Flight |
| Take It Easy | 0.00× | Restores some Fun | Cargo Delivered |
| Socialize With Crew | 0.50× | Charisma and Social | Born to Fly |
| Review Flight Plan | 0.75× | Logic | Perfect Flight Plan |
| Study Procedures | 0.50× | Handiness | Perfect Flight Plan |
| Impress the Captain | 1.25× | Charisma; extra Fun drain; ranks 1–7 | Smooth Landing |
| Practice Passenger Service | 0.75× | Charisma; Commercial only | Smooth Landing |
| Double-Check Cargo | 0.75× | Handiness; Cargo only | Cargo Delivered |

The moodlet is configured as dominant-tone loot, so it follows the game’s dominant work-tone selection. In this build Take It Easy reuses the Happy Cargo Delivered moodlet even outside Cargo; it does not create a new delivery reward. Work Normally is the default. The game’s standard Leave Work Early action remains available.

## Moodlets

| Moodlet | Emotion | Strength | Duration |
| --- | --- | --- | --- |
| Smooth Landing | Confident | +1 | 4 hours |
| Born to Fly | Inspired | +1 | 4 hours |
| Rough Flight | Tense | +1 | 3 hours |
| Jet Lagged | Uncomfortable | +1 | 3 hours |
| Captain of the Skies | Confident | +2 | 4 hours |
| Cargo Delivered | Happy | +1 | 4 hours |
| Passenger Problems | Tense | +1 | 3 hours |
| Perfect Flight Plan | Focused | +1 | 4 hours |

### Smooth Landing

A gentle touchdown, a calm cabin, and only one overly enthusiastic round of applause.

### Born to Fly

For a moment, all those early mornings and careful checklists feel worth it.

### Rough Flight

The flight is over. The shoulders have yet to receive the announcement.

### Jet Lagged

The clock says one thing. Every fibre of this Sim says nap.

### Captain of the Skies

Steady judgement. Capable crew. An excellent day to be in command.

### Cargo Delivered

Every crate accounted for. Every signature collected. Beautiful.

### Passenger Problems

Apparently a delay is a personal insult, and this Sim has been appointed to receive the feedback.

### Perfect Flight Plan

Fuel, weather, alternates, and the tiny detail everybody else missed. Ready for departure.

All moodlets use native emotion systems and existing vanilla icons. They are granted by task completion, social outcomes, dominant work tones, or chance-card results as specified here; Jet Lagged is an event outcome, not an automatic time-zone simulation.

## Aviation socials

| Interaction | Unlock | Actor moodlet |
| --- | --- | --- |
| Tell Aviation Story | Level 1 · either route | Born to Fly |
| Brag About Smooth Landing | Level 4 · either route | Smooth Landing |
| Complain About Turbulence | Level 4 · either route | Rough Flight |
| Discuss Aircraft | Level 2 · either route | Perfect Flight Plan |
| Tell Passenger Horror Story | Level 6 · Commercial Aviation | Passenger Problems |
| Discuss Cargo Logistics | Level 6 · Cargo Aviation | Cargo Delivered |
| Discuss Flight Routes | Level 3 · either route | Perfect Flight Plan |
| Complain About Delayed Departure | Level 2 · either route | Rough Flight |
| Share Flying Tips | Level 8 · either route | Captain of the Skies |

These are friendly conversation mixers using existing story-telling animation and standard small friendship-benefit loot. They are unlocked through a hidden career access buff, with level and branch availability tests. The career participant receives the listed moodlet. Child and older conversation partners are supported. The social’s configured outcome is deterministic; there is no custom social-failure roll or persistent named airline colleague. Chance cards themselves do not change relationships.

## Uniforms and vanilla rewards

| Career stage | Existing outfit generator | Visual intent |
| --- | --- | --- |
| Ranks 1–2 | Maintenance worker · 159411 | Practical ground operations attire |
| Shared ranks 3–5 | Office worker · 159412 | Professional trainee / junior pilot substitute |
| Commercial ranks 6–7 | Decent business suit · 159424 | More formal flight-crew substitute |
| Cargo ranks 6–7 | Office worker · 159412 | Less formal professional freight crew |
| Both branches 8–10 | Expensive business suit · 159423 | Senior command prestige |

Outfits are generated from the game’s vanilla CAS definitions. This does not guarantee a specific white shirt, captain’s stripes, hat, or identical styling for every body frame. No custom CAS mesh, texture, badge, or hat is supplied. Uniform appearance across body frames is unverified.

| Unlock | Vanilla object reward | Aviation interpretation |
| --- | --- | --- |
| Shared level 3 | Base Game Astronaut level-3 reward · definition 46377 | Sky-themed training memento |
| Shared level 5 | Base Game Astronaut level-5 desk reward · definition 48147 | Flight-planning operations desk |
| Either branch level 8 | Base Game Business level-2 desk decoration · definition 72400 | Command office recognition |
| Either branch level 10 | Another copy of definition 46377 | Career-completion sky-themed memento |

The reward system grants an object and unlocks its existing Build/Buy entry. Original names and appearances remain unchanged; these are not new aircraft, pilot wings, luggage, or flight-bag objects. The desk and decoration are practical vanilla substitutes. There is no bespoke physical licence, aviation trophy, or captain’s hat reward. Cash promotion bonuses are listed with each rank.

The career icon and branch imagery are existing Astronaut assets. Native panels, fonts, dialogs, animations, and sound handling remain in use. This guide is an external document; the mod does not add an external-style dashboard or replace the game’s UI.

## Chance-card rules

The work interaction schedules a native adventure opportunity with a 35% base success chance and a 90-Sim-minute start offset. Eligible cards have equal initial weight, filtered by branch and rank. Each card has two choices, each with two equally weighted outcomes (50/50 within that choice). Those settings describe the tuning; the actual timing and dialog flow still need a live work-shift test.

Performance changes target this career’s own performance statistic. Positive money values are household Simoleon rewards; no listed outcome charges a fee. Moodlets are temporary. Skill, trait, and mood do not change these outcome weights in this build. Choices can help or hinder eventual promotion through performance, but do not directly promote the Sim.

All outcomes below are spoilers. Decisions retain ordinary operational caution; the humour comes from paperwork, passengers, crew dynamics, and very demanding garden gnomes.

### The Clipboard Conundrum

**Eligibility:** Shared training path, levels 1–2.

Two departure lists. One gate. Three supervisors who are certain the other two have the correct version. How should the newest aviation hopeful untangle this?

**Choice: Check with operations**

- Outcome 1 · 50% · performance +7 · no money change · moodlet: Perfect Flight Plan. Operations finds the latest list. The queue starts moving, and somebody finally labels the clipboard.

- Outcome 2 · 50% · performance -2 · no money change · moodlet: none. The corrected list arrives late. The paperwork is right, even if the departure board is not.

**Choice: Organize the waiting queue**

- Outcome 1 · 50% · performance +5 · §75 · moodlet: Born to Fly. Clear directions keep everybody calm while dispatch sorts the list. A supervisor notices.

- Outcome 2 · 50% · performance -5 · no money change · moodlet: Rough Flight. The queue is immaculate. It is also at the wrong gate. Time for a very organized walk.

### A Very Scenic Shortcut

**Eligibility:** Shared training path, levels 2–3.

A training chart promises a shorter route, but its revision date looks older than the instructor's lucky pen. Trust the attractive line or check the current chart?

**Choice: Request the current chart**

- Outcome 1 · 50% · performance +8 · no money change · moodlet: Perfect Flight Plan. The new chart reveals a restriction. Good catch! The instructor adds a very satisfying tick to the training record.

- Outcome 2 · 50% · performance +3 · no money change · moodlet: none. The route is unchanged, but the careful cross-check earns quiet approval.

**Choice: Plan a familiar alternate**

- Outcome 1 · 50% · performance +6 · no money change · moodlet: Born to Fly. The longer route works beautifully. The instructor appreciates a sensible backup plan.

- Outcome 2 · 50% · performance -3 · no money change · moodlet: none. The alternate is safe but inefficient. The lesson ends with extra homework on route planning.

### Mechanical Warning

**Eligibility:** Shared training path, levels 3–5.

A cockpit indication cannot decide whether everything is fine. The aircraft is still at the gate. Maintenance is available, and dispatch is watching the clock.

**Choice: Ask maintenance to inspect**

- Outcome 1 · 50% · performance +9 · no money change · moodlet: Perfect Flight Plan. A faulty sensor is replaced. The delay was worthwhile, and the captain praises the decision.

- Outcome 2 · 50% · performance +2 · no money change · moodlet: Rough Flight. No fault is found. The flight leaves late, but the checks are properly completed.

**Choice: Run the checklist with the captain**

- Outcome 1 · 50% · performance +7 · no money change · moodlet: Smooth Landing. The checklist identifies a setup error. Maintenance confirms the correction, and the flight departs.

- Outcome 2 · 50% · performance -3 · no money change · moodlet: Rough Flight. The warning persists. The aircraft stays grounded for maintenance, costing time and earning a lengthy report.

### Checklist, Meet Ego

**Eligibility:** Shared training path, levels 4–5.

Two crew members disagree over the preflight routine. Both are speaking louder. Neither is making the checklist any shorter.

**Choice: Review the procedure together**

- Outcome 1 · 50% · performance +8 · no money change · moodlet: Perfect Flight Plan. The written procedure settles the issue. Everybody keeps their dignity, mostly.

- Outcome 2 · 50% · performance +2 · no money change · moodlet: none. The briefing takes longer than expected. The disagreement is resolved before departure.

**Choice: Ask the captain to mediate**

- Outcome 1 · 50% · performance +6 · no money change · moodlet: Born to Fly. A calm command decision gets the team moving. Knowing when to ask for help is a useful skill.

- Outcome 2 · 50% · performance -2 · no money change · moodlet: Rough Flight. The captain resolves the problem, then assigns this Sim the follow-up paperwork.

### Unexpected Turbulence

**Eligibility:** Both branches / shared path, levels 4–10.

Rough air interrupts an otherwise ordinary flight. The crew has secured the cabin. Should the flight request smoother air or stay on the assigned route while monitoring conditions?

**Choice: Request a different altitude**

- Outcome 1 · 50% · performance +8 · no money change · moodlet: Smooth Landing. Clearance arrives and the ride improves. Even the coffee seems relieved.

- Outcome 2 · 50% · performance +2 · no money change · moodlet: Rough Flight. Other aircraft have had the same idea. Clearance takes time, but the crew handles the wait professionally.

**Choice: Maintain clearance and monitor**

- Outcome 1 · 50% · performance +6 · no money change · moodlet: Smooth Landing. The rough patch passes quickly. Good coordination keeps the flight composed.

- Outcome 2 · 50% · performance -4 · no money change · moodlet: Rough Flight. The bumps continue, so the captain coordinates a route change. Sensible, but tiring.

### A Passenger Has Notes

**Eligibility:** Commercial Aviation, levels 6–10.

After a delay, a passenger requests an explanation, an apology, and apparently control of the airline. The cabin crew asks for help.

**Choice: Give a clear, calm explanation**

- Outcome 1 · 50% · performance +8 · no money change · moodlet: Smooth Landing. An honest update does the trick. The passenger even thanks the crew. Somewhere, a miracle is filed.

- Outcome 2 · 50% · performance -3 · no money change · moodlet: Passenger Problems. The explanation is accurate. The passenger remains unimpressed and sends a strongly worded complaint.

**Choice: Coordinate help through the cabin crew**

- Outcome 1 · 50% · performance +6 · §100 · moodlet: Born to Fly. The crew organizes assistance and keeps the aisle clear. Teamwork earns a commendation.

- Outcome 2 · 50% · performance -4 · no money change · moodlet: Passenger Problems. Assistance takes longer than expected. The crew manages the situation, but the atmosphere stays prickly.

### Storm Ahead

**Eligibility:** Commercial Aviation, levels 7–10.

Conditions near the destination are deteriorating. Dispatch offers a hold with a firm fuel limit or an early diversion to an alternate. The passengers would prefer a third option called Already Home.

**Choice: Divert to the alternate**

- Outcome 1 · 50% · performance +9 · no money change · moodlet: Captain of the Skies. The alternate welcomes the flight. A safe arrival earns praise, even if the bus ride inspires fewer compliments.

- Outcome 2 · 50% · performance +3 · no money change · moodlet: Jet Lagged. The diversion is the right call, but arranging onward travel leaves this Sim exhausted.

**Choice: Hold within the planned limit**

- Outcome 1 · 50% · performance +7 · no money change · moodlet: Smooth Landing. The weather clears before the limit, and the flight lands safely. The crew works like clockwork.

- Outcome 2 · 50% · performance -3 · no money change · moodlet: Jet Lagged. Conditions do not improve. The crew diverts at the planned limit and completes a very long duty day.

### The Microphone Is On

**Eligibility:** Commercial Aviation, levels 6–10.

The arrival announcement is due. The captain could keep it crisp or add a light-hearted welcome. The microphone has no opinion. The passengers may have several.

**Choice: Keep it clear and concise**

- Outcome 1 · 50% · performance +6 · no money change · moodlet: Smooth Landing. Gate information, local time, and a warm welcome. Exactly what a tired cabin needed.

- Outcome 2 · 50% · performance +1 · no money change · moodlet: none. A gate change arrives immediately afterward. Time for a second, equally concise announcement.

**Choice: Add a gentle aviation joke**

- Outcome 1 · 50% · performance +8 · §100 · moodlet: Born to Fly. The cabin laughs. A passenger sends the airline a compliment, and the crew awards an unofficial comedy certificate.

- Outcome 2 · 50% · performance -4 · no money change · moodlet: Passenger Problems. Silence. Then one polite cough. The announcement becomes impressively concise after that.

### The Captain's Check Flight

**Eligibility:** Commercial Aviation, levels 8–10.

A senior examiner joins the flight deck for a routine command check. Everything is ready, apart from the part of this Sim's brain currently rehearsing every possible mistake.

**Choice: Stick to the prepared briefing**

- Outcome 1 · 50% · performance +10 · §200 · moodlet: Captain of the Skies. Clear planning and calm decisions earn an excellent report. The examiner even smiles.

- Outcome 2 · 50% · performance -2 · no money change · moodlet: Rough Flight. The flight is solid. A small briefing omission earns extra coaching instead of a gold star.

**Choice: Invite the crew to contribute**

- Outcome 1 · 50% · performance +9 · §150 · moodlet: Captain of the Skies. The crew catches a detail together. The examiner praises inclusive leadership.

- Outcome 2 · 50% · performance +1 · no money change · moodlet: Jet Lagged. The discussion runs long. Useful contributions, less useful timekeeping.

### Mystery Cargo

**Eligibility:** Cargo Aviation, levels 6–10.

One crate has immaculate paperwork and a deeply unhelpful description: Miscellaneous Interesting Items. Dispatch needs the contents and handling requirements verified before loading.

**Choice: Request a documented inspection**

- Outcome 1 · 50% · performance +9 · no money change · moodlet: Cargo Delivered. The crate contains fragile display gnomes. Correct handling notes prevent a ceramic catastrophe.

- Outcome 2 · 50% · performance +2 · no money change · moodlet: Rough Flight. The inspection confirms the shipment, but the flight misses its preferred slot.

**Choice: Hold the crate and contact the shipper**

- Outcome 1 · 50% · performance +7 · §100 · moodlet: Perfect Flight Plan. The shipper provides the missing details. The crate is cleared, and dispatch thanks this Sim for catching the omission.

- Outcome 2 · 50% · performance -3 · no money change · moodlet: Rough Flight. The shipper cannot be reached. The crate stays behind until verified; the rest of the freight travels safely.

### A Gnome Too Many

**Eligibility:** Cargo Aviation, levels 7–10.

The load sheet and the warehouse count disagree by one surprisingly heavy garden gnome. Departure waits until the numbers match.

**Choice: Recount and recalculate**

- Outcome 1 · 50% · performance +9 · no money change · moodlet: Perfect Flight Plan. A duplicate entry explains everything. The corrected load sheet earns a dispatch commendation.

- Outcome 2 · 50% · performance +3 · no money change · moodlet: Jet Lagged. A full recount takes time. The final figures are correct, and the coffee is now cold.

**Choice: Ask loading staff to cross-check**

- Outcome 1 · 50% · performance +7 · §125 · moodlet: Cargo Delivered. The loaders find a misplaced pallet. Teamwork puts both the gnome and the paperwork in the right place.

- Outcome 2 · 50% · performance -3 · no money change · moodlet: Rough Flight. Another discrepancy appears. The crew delays departure and completes the reconciliation properly.

### Special Delivery

**Eligibility:** Cargo Aviation, levels 6–10.

A time-sensitive shipment arrives close to departure. It is properly documented, but fitting it into the verified load will take coordination.

**Choice: Coordinate a revised load plan**

- Outcome 1 · 50% · performance +8 · §200 · moodlet: Cargo Delivered. The loading team makes it work within all limits. The customer sends a delivery bonus.

- Outcome 2 · 50% · performance -2 · no money change · moodlet: none. The revision takes too long for this departure. The shipment is booked onto the next suitable flight.

**Choice: Protect the current departure slot**

- Outcome 1 · 50% · performance +6 · §100 · moodlet: Perfect Flight Plan. The existing freight arrives on time, and dispatch finds another service for the urgent shipment.

- Outcome 2 · 50% · performance -3 · no money change · moodlet: Rough Flight. The customer is disappointed, although the decision protects the confirmed schedule.

### The Long Way Home

**Eligibility:** Cargo Aviation, levels 8–10.

The destination runway is unavailable. Dispatch proposes two suitable alternates: one nearer with a loading queue, one farther with space ready. Both fit the flight plan limits.

**Choice: Choose the nearer alternate**

- Outcome 1 · 50% · performance +8 · no money change · moodlet: Cargo Delivered. The queue clears just in time. The cargo arrives safely, and the crew gets an earlier rest.

- Outcome 2 · 50% · performance +1 · no money change · moodlet: Jet Lagged. The loading queue lasts longer than forecast. The goods are safe, but the body clock has filed a grievance.

**Choice: Choose the alternate with space**

- Outcome 1 · 50% · performance +9 · §150 · moodlet: Captain of the Skies. Ground handling is ready on arrival. A coordinated diversion keeps the onward shipment moving.

- Outcome 2 · 50% · performance -3 · no money change · moodlet: Jet Lagged. The longer route works, but the onward truck is delayed. This Sim completes one more round of paperwork.

## Implementation and compatibility

The package contains 359 resources, including 246 custom tuning definitions and 22 English string tables with 294 entries each. Custom resources use stable, namespaced IDs; the package does not override existing EA tuning IDs or contain new meshes, textures, CAS assets, furniture, animations, or audio.

The small companion script attaches task interactions to objects already offering the corresponding native computer, mirror, or jogging action. It chains the previous loader, checks missing resources, and avoids duplicate injection. Both mod files are needed for the intended experience. No external script framework is required.

The target is Base Game compatibility, using local Base Game template resources. The observed session included packs and other mods, so a clean Base Game launch and broad mod compatibility are not established by that test. After a major game patch, retest tuning and the game’s Python runtime.

English is deliberately supplied in all locale slots. For translations, replace the relevant string tables while keeping stable keys. Do not treat the English fallback as a completed translation.

## Validation and remaining play tests

Confirmed: package round-trip, unique keys, custom-reference resolution, matching salary/schedule/UI data, both track graphs, promotion objectives, seven separate task counters, all chance-card writing and outcomes, social outcome structure, localization coverage, and mocked injector boundary tests. In the original branding build, the actual game loader returned every custom tuning definition. That live career panel displayed Reach Level 2 Logic and Study Flight Procedures.

Not yet confirmed through live play: task completion and reset; every promotion and the branch dialog; complete daytime and overnight shifts; pay, PTO, raises, and leave-early; chance-card dialogs and outcome execution; social menu use; uniform appearance and object delivery; new/existing save reload; removal; and a Base-Game-only launch. Automated game input was unreliable, and the user paused the session. No save command was issued by the assistant.

The renamed build preserves all numeric resource IDs and gameplay data, and passes package and injector checks. It has not been relaunched for a second live test. The job remains Pilot in Find a Job. The beta is an installable gameplay mod with a complete implemented design. It is not labelled fully play-tested. Read README.md for installation and VALIDATION.md for the precise evidence.
