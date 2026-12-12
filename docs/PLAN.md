# Ashen Wilds — Project Plan

> **Pack name:** **Ashen Wilds** (the repo is still called `RLReimagined`; that's only the folder name).
> **Status:** Phase 2 — survival core.
> **Last updated:** 2026-12-12

This document is the master plan. It is written for someone who has never made a modpack, so every technical word is explained the first time it shows up, and there is a glossary at the end ([Appendix A](#appendix-a--glossary)).

---

## 1. Your decisions so far

| # | Question | Your answer | What it means in practice |
|---|----------|-------------|---------------------------|
| 1 | Version / loader | Go with recommendation | **Minecraft 1.21.1 on NeoForge** (reasons in [§3](#3-why-minecraft-1211--neoforge)) |
| 2 | Where it's published | CurseForge | We build and test for the CurseForge app and its rules |
| 3 | Custom code | Yes, a custom mod | We write our own small mod that ties the pack together ([§7](#7-the-custom-mod)) |
| 4 | Performance | Must run well | Performance mods are required from day one, not added at the end |
| 5 | Players | Single-player **and** multiplayer | Every phase gets tested on a server too, and we ship a server pack |
| 6 | Difficulty | Same brutal feel as RLCraft | Death is common and expected. No easy mode for now |
| 7 | RLCraft systems | Keep all of them | Every core RLCraft system gets a modern replacement ([§4](#4-rlcraft-system-map--what-replaces-what)) |
| 8 | What makes it unique | Dark fantasy, seasons, stronger progression, light story | See [§2](#2-the-pitch) and [§6](#6-progression-and-story) |
| 9 | Ending | Endless | Milestone bosses, but no "you win" screen |
| 10 | Quest book | Yes | FTB Quests, used for teaching **and** telling the story |
| 11 | Tech | None, pure fantasy | No Create, no machines, no automation mods |
| 12 | Mod choices | Go with recommendations | My picks are in [§5](#5-mod-list-first-draft) |
| 13 | Combat | Epic Fight | Souls-like combat: dodging, stamina, weapon movesets |
| 14 | Magic | Revisit later | We leave room for it; nothing is added yet |
| 15 | Your experience | Explain everything | I explain each step, and there's a glossary |
| 16 | Size | Kitchen sink is fine, no deadline | Probably 200–300 mods once libraries are counted |
| 17 | Repo tooling | packwiz | The mod list lives in git as text files ([§8](#8-how-the-repo-works)) |
| 18 | Name | Its own distinct name | Name shortlist is in [§9](#9-naming) |

---

## 2. The pitch

**One sentence:** a brutal open-world survival pack where you start with almost nothing, the world is trying to kill you, and an ancient rot is spreading across the land with every passing season.

### What we keep from RLCraft (the "fun formula")
1. **The world is hostile.** Dragons, sea serpents, elite mobs and infections. You are not the strongest thing out there.
2. **Survival takes effort.** Thirst, body temperature, limb damage, and no punching trees.
3. **Power is earned.** Skill levels lock better gear, and health grows slowly.
4. **Exploring pays off.** Dangerous dungeons hold loot worth the risk.
5. **Things go wrong in surprising ways.** You will die often, and the stories you get from that are part of the fun.

### What makes this pack its own thing
| RLCraft | This pack |
|---------|-----------|
| Mixed theme (fantasy plus random mods) | **A consistent dark-fantasy setting**: ruins, rot, dying light, ancient dragons |
| Weather and temperature, no real seasons | **Seasons that change how you play**: winters can kill you, the rot spreads in autumn, crops follow the seasons |
| Vanilla-style click combat | **Epic Fight**: dodging, stamina, weapon movesets, readable boss fights |
| Open-ended, players are often lost | **A quest book that teaches the mechanics and tells the story**, while still letting you go anywhere |
| Difficulty scales mostly by distance and time | **"The Rot" as a world-level threat** that grows as the world ages (from our custom mod) |
| No story | **A light story** told through quests, lore pages in dungeons, and milestone bosses |

### The light story (first draft — change anything you like)
> Long ago the great dragons, the **Wardens**, sealed a living blight called **the Rot** deep under the earth. The Wardens grew old, then mad, and the seal began to crack. You wake as one of the **Unremembered**, a nameless wanderer with no gear and no memory, in a world where the Rot comes back stronger every autumn.
>
> You will never cure the world. But you can push the Rot back, hunt the mad Wardens, and maybe find out who you were.

- **How it's told:** quest chapters, torn journal pages found in dungeons, and short descriptions on boss drops. No long text walls.
- **Why it's endless:** the Rot keeps escalating as the world ages. Killing milestone bosses pushes it back for a while, but it never goes away for good.
- **How it uses existing mods:** the Rot is Fungal Infection: Spore (the fungal-parasite mod), the mad Wardens are Ice and Fire dragons, and the seasons come from Serene Seasons. The custom mod and quests turn these separate mods into one story.

---

## 3. Why Minecraft 1.21.1 + NeoForge

- **A "loader"** is the program that lets Minecraft run mods. NeoForge is the loader most big modpacks use now.
- **1.21.1 has the most mods by far.** Most large packs in late 2026 (for example All the Mods 10) are still on 1.21.1.
- **Every must-have mod I checked has a 1.21.1 NeoForge version:** Epic Fight, Ice and Fire Community Edition, L_Ender's Cataclysm, Mowzie's Mobs, When Dungeons Arise, Tough As Nails, Fungal Infection: Spore, FTB Quests and others ([§5](#5-mod-list-first-draft)).
- **Newer versions (26.1.x) aren't ready for us yet.** As of late 2026, Epic Fight and L_Ender's Cataclysm reportedly don't have 26.1 builds. We can revisit moving up later; it would be a separate project.
- 1.21.1 NeoForge runs on **Java 21**. The CurseForge app installs that for you automatically.

---

## 4. RLCraft system map — what replaces what

Status key: ✅ = confirmed to have a NeoForge 1.21.1 version · 🟡 = exists but is a community port, or needs a compatibility check · ❌ = not available

> **Updated 2026-12-12:** every mod here was checked on CurseForge. Full results are in **[MODS.md](MODS.md)**.

| RLCraft pillar | RLCraft used (1.12.2) | Our replacement (1.21.1 NeoForge) | Status |
|----------------|-----------------------|-----------------------------------|--------|
| Dragons and mythical beasts | Ice and Fire | **Ice and Fire: Community Edition** | ✅ |
| Huge hostile mob variety | Lycanites Mobs | Mix: **Alex's Mobs (Unofficial Port)**, **Mowzie's Mobs**, **Undead Unleashed – Continued**, **Mobs of Mythology** | ✅/🟡 |
| Parasites | Scape and Run: Parasites | **Fungal Infection: Spore** (plus the Spore Suite add-ons). It's a fungal infection rather than a parasite, which suits the dark-fantasy theme better | ✅ |
| Elite mobs with special powers | Infernal Mobs | **Champions Unofficial** (champion mobs with special abilities called "affixes") | 🟡 |
| Bosses | Various | **L_Ender's Cataclysm**, Mowzie's Mobs, Ice and Fire dragons | ✅ |
| Limb damage | First Aid | **First Aid New** | ✅ |
| Thirst and temperature | Simple Difficulty | **Tough As Nails** (from the same developers as Serene Seasons, so they're designed to work together) | ✅ |
| Slow, primitive early game | No Tree Punching | **Our own "Primitive Age" (KubeJS)**: see [design/primitive-age.md](design/primitive-age.md). No Tree Punching Remastered blocks automatic downloads, so we wrote our own | ✅ |
| Skill levels locking gear | Reskillable / Level Up | **Reskillable Reimagined** (direct successor) | ✅ |
| Lots of weapon types | Spartan Weaponry | **Spartan Weaponry Unofficial** + **Epic Fight Weapons Compat** (needs a moveset check) | 🟡 |
| Combat feel | Vanilla + Better Survival | **Epic Fight** (new for us) | ✅ |
| Big dungeons and towers | Battle Towers, Roguelike Dungeons, Recurrent Complex | **When Dungeons Arise**, YUNG's structure mods, Dungeon Now Loading | ✅ |
| Realistic trees | Dynamic Trees | **Dynamic Trees** | ✅ |
| Accessory slots (rings, amulets) | Baubles | **Curios API** (already in the pack) | ✅ |
| Difficulty rising over time and distance, heart pickups | Scaling Health | No 1.21.1 port exists, so **the custom mod does this** ([§7](#7-the-custom-mod)) | ❌ → custom |
| Fast travel | Waystones | **Waystones** | ✅ |
| Map | Antique Atlas | **Antique Atlas: Reborn** | ✅ |
| Seasons | *(not in RLCraft)* | **Serene Seasons** | ✅ |
| Quest book | *(not in RLCraft)* | **FTB Quests** | ✅ |

---

## 5. Mod list (first draft)

This is the **starting** list, not the final one. Phase 1 checks every entry, and anything that doesn't work gets swapped out.

**Libraries and plumbing** (mods other mods need, plus our tools)
- KubeJS ✅: lets us change recipes, loot, and drops with small script files, without writing a full mod
- FTB Quests ✅, FTB Library, FTB Teams (co-op quest progress in multiplayer)
- Curios API ❓, GeckoLib, Citadel (Unofficial Port), and others as needed

**Performance** (required from day one)
- ModernFix, FerriteCore, Sodium (NeoForge) *or* Embeddium, ImmediatelyFast, Entity Culling. All ❓. I'll pick the current best set in Phase 1.
- Optional: Distant Horizons (very far view distance; heavy, so off by default)

**Survival core**
- Tough As Nails ✅, Serene Seasons ✅, First Aid New ✅, Reskillable Reimagined ✅, plus our own Primitive Age scripts

**Combat**
- Epic Fight ✅, Epic Fight – Mod Compat, Epic Fight Weapons Compat, Epic Fight: Skill Tree (official add-on; *decision to make later:* it may overlap with Reskillable)
- Spartan Weaponry Unofficial 🟡, Simply Swords ❓, Epic Knights ❓

**Threats**
- Ice and Fire CE ✅, L_Ender's Cataclysm ✅, Mowzie's Mobs ✅ (+ the *Mowzie's Cataclysm* bridge mod)
- Alex's Mobs (Unofficial Port) 🟡 *(only one of the two ports: never install both)*
- Undead Unleashed – Continued ✅, Mobs of Mythology ✅
- Fungal Infection: Spore ✅ + SporeWithin / Spore Suite add-ons 🟡
- Champions Unofficial 🟡
- Blood-moon style events: to be chosen ❓

**World and exploration**
- Terrain: Tectonic and/or Terralith ❓, plus a dark-fantasy biome mod (to be chosen)
- Dynamic Trees ✅
- Structures: When Dungeons Arise ✅, YUNG's suite ❓, Dungeon Now Loading (port) 🟡, Integrated Dungeons & Structures ❓
- Lootr ❓ (every player in multiplayer gets their own copy of each chest's loot)
- Waystones ❓, a limited map mod ❓

**Look and feel** (dark fantasy)
- Custom main menu and loading screen, a darker sky and fog style, ambient sound mods (all ❓, Phase 8)

> **Rule we'll follow:** no tech mods, and nothing that breaks the medieval/dark-fantasy feel. When two mods do the same job, we pick one.

---

## 6. Progression and story

RLCraft's progression is loose. Ours has clear **Ages**, but you can still go anywhere and attempt anything early; the world is just very likely to kill you.

| Age | Rough player power | Main goals | Gate (what moves you on) |
|-----|--------------------|------------|--------------------------|
| **I — The Unremembered** | Flint and bone tools, leather | Survive the first winter. Learn thirst, temperature and limbs | Craft first iron tools; reach skill level X |
| **II — The Wanderer** | Iron, basic Spartan weapons | Clear your first dungeons, find lore pages, set up waystones | First Mowzie's boss |
| **III — The Rotbreaker** | Steel-tier / dungeon gear | Fight the Rot: clear infected areas, destroy its nests | Clear a "Rot heart" (custom event) |
| **IV — The Wardenslayer** | Dragon gear | Hunt the mad Wardens (Ice and Fire dragons) | Kill each of the three dragon types |
| **V — The Endless Dark** | Cataclysm-tier | Cataclysm bosses, Nether/End threats, the Rot keeps growing | None: this is endgame |

- **Gating tools:** Reskillable Reimagined (skill level needed to use an item), FTB Quests (story and rewards), and KubeJS (recipes and loot).
- **Seasons tie in:** for example, *winter* is the deadliest time for temperature and food, *autumn* is when the Rot spreads fastest, and *spring* is the safe time to travel and build.
- **Health growth:** you start with less health and gain hearts from boss kills and rare items, like RLCraft. The exact method depends on what we find in Phase 1 (an existing mod or our custom mod).

Exact numbers (skill levels, health amounts, spawn rates) are decided during the balance passes, not now.

---

## 7. The custom mod

**What it is:** a small Java mod we write ourselves. It does the things no existing mod or script can do, and makes the pack feel like one designed game instead of a pile of mods.

**Rule:** if KubeJS scripts or config files can do it, we use those instead. They're easier to change and less likely to break. Code is only for what's left.

**Candidate features** (in priority order; each one is confirmed only when we get to it):
1. **The Rot meter:** a world-level difficulty value that rises over time and with seasons, and drops when you kill milestone bosses. It changes spawns, Spore spreading speed and Champion frequency.
2. **Health progression**, if no maintained Scaling Health-style mod exists: lower starting health and heart items.
3. **Season events:** for example, a "Rot Bloom" in autumn or a "Long Night" in deep winter.
4. **Lore items:** readable journal pages that unlock quest entries.
5. **Glue between mods:** small fixes when two mods disagree (for example, Epic Fight damage vs. First Aid limbs).

**Technical facts** (you don't need to understand these yet):
- Lives in the `mod/` folder of this repo, written in Java 21 against NeoForge 1.21.1, built with Gradle.
- Published to CurseForge as its own project so the modpack can include it.

---

## 8. How the repo works

We use **packwiz**, a tool that stores a modpack as small text files instead of downloaded mod files.

```
RLReimagined/          ← the repo (the pack inside is "Ashen Wilds")
├── README.md          ← short intro
├── docs/              ← plans and design notes (this file)
├── pack/              ← the modpack itself (packwiz files)
│   ├── pack.toml      ← name, version, Minecraft + NeoForge versions
│   ├── index.toml     ← list of every file in the pack (generated)
│   ├── mods/          ← one small .pw.toml file per mod ("where to download X")
│   ├── config/        ← our changes to mod settings
│   ├── kubejs/        ← our scripts (recipes, loot, tweaks)
│   └── config/ftbquests/ ← the quest book
└── mod/               ← our custom mod's source code (later)
```

**The cycle for every change:**
1. I (or you) change something: add a mod, edit a config, write a quest.
2. Git saves it as a commit, so every change is recorded and can be undone.
3. `packwiz curseforge export` builds a `.zip` that the CurseForge app can import.
4. You import it into the CurseForge app, play, and tell me what felt good or bad.
5. Repeat.

**How you'll test:** CurseForge app → *Create Custom Profile* → *Import* → choose the `.zip`. I'll write detailed step-by-step instructions when we get there.

---

## 9. Naming

**Chosen name: Ashen Wilds** (picked 2026-12-12).

- No CurseForge or Modrinth pack used that exact name when we checked.
- Several packs have *similar* names, though: "Ashen", "Ashen Realms" (also an Epic Fight pack), "Ashen Reclamation", "Ashen Path", "Ashen Deeps". The CurseForge page should make our own identity clear (dark fantasy, the Rot, RLCraft-style survival) so people don't confuse them.
- Other names we considered: Rotbound, Grimward, Hollowreach, The Unremembered, Duskborne.

---

## 10. Phases

Each phase ends with something you can actually play or look at. There's no deadline, so phases take as long as they need.

### Phase 0 — Foundations *(this document)*
- [x] Collect your answers
- [x] Research what exists on 1.21.1 NeoForge
- [x] **You:** pick a name → **Ashen Wilds**
- [x] **You:** install the CurseForge app on your PC
- [x] Get network access for this project (a separate cloud environment called "RLReimagined")
- [x] Set up packwiz in `pack/` (Minecraft 1.21.1, NeoForge 21.1.268)

### Phase 1 — Skeleton pack ✅ *(done 2026-12-12)*
Minecraft + NeoForge + libraries + performance mods. Check every ❓ and 🟡 in [§4](#4-rlcraft-system-map--what-replaces-what) and [§5](#5-mod-list-first-draft).
**Done when:** the pack launches to the main menu, and you can create a world and a server with it.
- [x] Check every planned mod on CurseForge (results in [MODS.md](MODS.md))
- [x] Add performance + library mods (16 mods)
- [x] Dedicated server boots with the pack
- [x] **You:** import the pack into the CurseForge app, reach the main menu, create a world → works, **~110 FPS** (baseline with 16 mods)

### Phase 2 — Survival core *(in progress)*
Tough As Nails, Serene Seasons, First Aid New, Reskillable Reimagined, and our own Primitive Age (replacing No Tree Punching Remastered).
- [x] Add the mods
- [x] Write the Primitive Age in KubeJS (flint knapping, plant fiber, flint tools, no log drops by hand)
- [x] First "brutal" settings pass (see [MODS.md](MODS.md#our-settings-changes))
- [x] Server smoke tests pass (`tools/smoke-tests.txt`)
- [ ] **You:** play the first few in-game days and report what felt too easy, too hard, or confusing
**Done when:** surviving the first in-game week is hard but understandable.

### Phase 3 — Combat
Epic Fight + compat add-ons + weapon mods. Test every weapon type for a working moveset.
**Done when:** fighting a normal mob feels good, and no weapon is broken or overpowered.

### Phase 4 — The world and its threats
Terrain, structures, mobs, dragons, Spore, Champions.
**Done when:** exploring is dangerous, varied, and no structure or mob crashes the game.

### Phase 5 — Integration and balance (first pass)
KubeJS + configs: spawn rates, loot tables, skill locks, recipe changes, removing duplicate items.
**Done when:** Ages I–III play through without obvious exploits or dead ends.

### Phase 6 — Custom mod v1
Build the custom mod's first features ([§7](#7-the-custom-mod)), starting with the Rot meter.
**Done when:** the Rot rises and falls in a test world, and it works on a server.

### Phase 7 — Quests and story
The quest book: a tutorial chapter, one chapter per Age, lore pages, and boss milestones.
**Done when:** a new player can learn the pack from the quest book alone.

### Phase 8 — Polish and release
Menu and loading screen, a dark-fantasy look, a server pack, a CurseForge project page, and an alpha release.
**Done when:** someone other than us can download it from CurseForge and play.

### Later
- **Magic** (we revisit this as planned; Iron's Spells 'n Spellbooks has Epic Fight add-ons, so it's a strong candidate)
- More balance passes from playtester feedback
- Maybe a move to a newer Minecraft version once the key mods support it

---

## 11. Risks and blockers

| Risk | Why it matters | What we do |
|------|----------------|------------|
| **Community ports** (Alex's Mobs, Spartan Weaponry, Champions, etc.) | Made by people who didn't write the originals, so they're more likely to have bugs or stop being updated | Test early, keep each one easy to remove, and have a backup choice |
| **Epic Fight vs. other mods** | Epic Fight changes combat deeply; mobs and weapons without support behave oddly | Use the compat add-ons; test every mob family and weapon type in Phase 3/4 |
| **First Aid vs. Epic Fight damage** | Two mods changing how damage works can conflict | Test in Phase 3; fix with the custom mod if needed |
| **Performance with 200+ mods** | RLCraft's biggest complaint | Performance mods from day one; measure FPS and memory each phase |
| **Network access in this cloud environment** | Building needs the CurseForge API, NeoForge's Maven server and Mojang's download servers | **Solved:** the "RLReimagined" cloud environment allows exactly those sites. Other mod sites (for example for custom mod dependencies) may need adding later |
| **CurseForge rules** | CurseForge modpacks may only include mods hosted on CurseForge | We only pick mods that are on CurseForge |
| **Mods that block automatic downloads** | Some authors turn off third-party downloads. The CurseForge app still installs them, but server packs and our test server can't fetch them | **Rule:** we only use mods that allow automatic downloads. Found so far: No Tree Punching Remastered, Threateningly Mobs, Never Punching Trees |
| **Scope creep** | A kitchen-sink pack can grow forever | Each phase has a "done when" goal; new ideas go into a backlog |

---

## Appendix A — Glossary

| Word | Meaning |
|------|---------|
| **Mod** | An add-on that changes or adds to Minecraft. It comes as a `.jar` file |
| **Modpack** | A curated set of mods plus settings, installed together as one package |
| **Loader** | The program that lets Minecraft load mods. We use **NeoForge** |
| **1.21.1** | The Minecraft version we build on. Mods only work on the version they were made for |
| **Library mod** | A mod that adds nothing you see. Other mods need it to run |
| **Port** | A mod updated to a newer Minecraft version. "Unofficial port" = updated by someone other than the original author |
| **Config** | A settings file for a mod (spawn rates, damage values, etc.) |
| **KubeJS** | A mod that lets us change the game with small JavaScript files, without writing a full mod |
| **Datapack** | A folder of data files (loot tables, recipes) that Minecraft reads. KubeJS can generate these for us |
| **FTB Quests** | The in-game quest book mod |
| **packwiz** | A tool that stores the modpack as text files in git and builds the CurseForge `.zip` |
| **Git / repo / commit** | Git tracks every change to files. The **repo** is the project folder, and a **commit** is one saved change |
| **Branch / pull request (PR)** | A branch is a separate line of changes. A PR is a request to merge a branch into the main version, so changes can be reviewed first |
| **Server pack** | A version of the modpack for running a multiplayer server (client-only mods like the minimap are removed) |
| **Client-side / server-side** | Client = the player's game. Server = the shared world. Some mods are needed on only one of them |
| **Moveset** | In Epic Fight, the set of attack animations and combos a weapon type has |
| **Affix** | A special power on a Champion mob (e.g. "reflects damage") |
| **Java / Gradle** | Java is the language Minecraft mods are written in. Gradle is the tool that builds the code into a `.jar` |

---

## Appendix B — Research sources (checked 2026-12-12)

- Ice and Fire CE: <https://www.curseforge.com/minecraft/mc-mods/iceandfire-ce>
- Epic Fight: <https://www.curseforge.com/minecraft/mc-mods/epic-fight-mod> · Weapons Compat: <https://www.curseforge.com/minecraft/mc-mods/epic-fight-weapons-compat>
- Alex's Mobs (Unofficial Port): <https://www.curseforge.com/minecraft/mc-mods/alexs-mobs-1-21-1-port>
- First Aid New: <https://www.curseforge.com/minecraft/mc-mods/first-aid-new>
- Tough As Nails: <https://www.curseforge.com/minecraft/mc-mods/tough-as-nails>
- When Dungeons Arise: <https://www.curseforge.com/minecraft/mc-mods/when-dungeons-arise>
- Fungal Infection: Spore: <https://www.curseforge.com/minecraft/mc-mods/fungal-infection-spore> · SporeWithin: <https://www.curseforge.com/minecraft/mc-mods/sporewithin>
- L_Ender's Cataclysm: <https://www.curseforge.com/minecraft/mc-mods/lendercataclysm> · Mowzie's Mobs: <https://modrinth.com/mod/mowzies-mobs>
- No Tree Punching Remastered: <https://www.curseforge.com/minecraft/mc-mods/no-tree-punching-remastered>
- Reskillable Reimagined: <https://www.curseforge.com/minecraft/mc-mods/reskillable-reimagined>
- Champions Unofficial: <https://www.curseforge.com/minecraft/mc-mods/champions-unofficial>
- Spartan Weaponry Unofficial: <https://www.curseforge.com/minecraft/mc-mods/spartan-weaponry-unofficial>
- FTB Quests (NeoForge): <https://www.curseforge.com/minecraft/mc-mods/ftb-quests-forge>
- Undead Unleashed – Continued: <https://www.curseforge.com/projects/817279> · Neo Mo' Creatures: <https://www.curseforge.com/minecraft/mc-mods/neo-mo-creatures>
- Dynamic Trees: <https://modrinth.com/mod/dynamictrees>
- Version landscape (1.21.1 vs 26.1): <https://www.minecraft-guides.com/mod-lists/best-rpg-mods-for-neoforge-26-1/>, <https://space-node.net/blog/best-minecraft-mods-2026>
