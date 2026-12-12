# Ashen Wilds — Mod List & Verification

This is the working list of mods: what's **in the pack now**, and what's **planned** for later phases.
Every planned mod was checked on 2026-12-12 by asking packwiz to add it from CurseForge for **Minecraft 1.21.1 + NeoForge**.

Status key:
- ✅ **Works:** CurseForge has a 1.21.1 NeoForge file, and packwiz can add it
- ⚠️ **Works, with a catch:** available, but read the note
- ❌ **Not available:** no 1.21.1 NeoForge file on CurseForge, so we need a replacement
- ⛔ **Blocks automatic downloads:** the author turned off third-party downloads. The CurseForge app can install it, but server packs and our test server can't fetch it. **We don't use these.**

*(Every ✅ mod below was also confirmed to allow automatic downloads.)*

---

## In the pack now (Phases 1–2)

| Mod | Why it's here | Runs on | Version |
|-----|---------------|---------|---------|
| ModernFix | Performance: faster loading, less memory | both | 5.28.0 |
| FerriteCore | Performance: less memory | both | 7.0.3 |
| Sodium | Performance: much faster rendering (higher FPS) | **client only** | 0.8.15 |
| ImmediatelyFast | Performance: faster rendering of text, HUD, etc. | **client only** | 1.6.15 |
| KubeJS (+ Rhino, Better Advanced Tooltips) | Our scripting tool for recipes, loot and tweaks | both | 2101.7.2 |
| FTB Quests (+ FTB Library, FTB Teams, Architectury API) | Quest book; Teams lets friends share quest progress | both | 2101.1.41 |
| FTB XMod Compat | Connects FTB Quests to KubeJS and JEI | both | 21.1.15 |
| Curios API | Accessory slots (rings, amulets), like RLCraft's Baubles | both | 9.6.1 |
| GeckoLib | Animation library many mob mods need | both | 4.9.6 |
| JEI (+ MezzConfig) | Look up any item's recipe in-game | both | 19.76.1 |

"Runs on: client only" means the mod is skipped when building a server, which is correct for graphics mods.

| Tough As Nails (+ GlitchCore) | Thirst and body temperature | both | 10.1.0.13 |
| Serene Seasons | Seasons (shares GlitchCore with Tough As Nails) | both | 10.1.0.3 |
| First Aid New | Limb damage; no natural healing | both | 1.3.7 |
| Reskillable Reimagined | Skill levels lock gear; extra hearts from levels | both | 4.1.7 |

Plus our own KubeJS scripts in `pack/kubejs/`: the **Primitive Age** ([design](design/primitive-age.md)) and world rules.

**Tested:** a NeoForge 21.1.268 dedicated server boots in about 5 seconds with no errors, and every smoke test in `tools/smoke-tests.txt` passes.
**Performance baseline:** about 110 FPS on your PC with the 16 Phase 1 mods.

## Our settings changes

Only files we change are stored in `pack/config/`; everything else uses each mod's defaults.

| Setting | Default | Ours | Why |
|---------|---------|------|-----|
| Tough As Nails `exhaustion_threshold` | 8.0 | **6.0** | You get thirsty about 25% faster |
| Tough As Nails `enable_hand_drinking` | false | **true** | You can sip from water by hand (very little thirst restored), so there's no dead end before you can make bottles |
| Tough As Nails `extremity_damage_delay` | 500 ticks | **300** | Extreme heat or cold hurts more often |
| Serene Seasons `sub_season_duration` | 8 days | **6** | 18-day seasons, a 72-day year. The first winter arrives around day 54 |
| World difficulty | (player's choice) | **always Hard** | Set by `kubejs/server_scripts/world_rules.js` every time the world loads |

Defaults we kept on purpose (they're already brutal):
- **First Aid:** natural health regeneration is **off**. You heal with bandages and plasters, plus a little from sleeping.
- **Reskillable:** iron gear needs skill level 5, diamond 15, netherite 30. You also gain extra hearts as you level up.

More tuning happens in the Phase 5 balance pass.

---

## Planned mods — verification results

### Survival core (Phase 2)
| Mod | Result | Notes |
|-----|--------|-------|
| Tough As Nails | ✅ 10.1.0.13 | Thirst + temperature. Needs GlitchCore |
| Serene Seasons | ✅ 10.1.0.3 | Same developers and library (GlitchCore) as Tough As Nails |
| First Aid New | ✅ 1.3.7 | Limb damage |
| No Tree Punching Remastered | ⛔ | Blocks automatic downloads. **Replaced by our own Primitive Age** |
| Reskillable Reimagined | ✅ 4.1.7 | Skill levels lock items |

### Combat (Phase 3)
| Mod | Result | Notes |
|-----|--------|-------|
| Epic Fight | ✅ 21.17.3.1 | |
| Epic Fight – Mod Compat | ✅ 1.1.0 | |
| Epic Fight Weapons Compat | ✅ 1.0.0 | Moveset support for other mods' weapons |
| Epic Fight: Skill Tree | ✅ 21.3.3 | Decide in Phase 3 whether it overlaps too much with Reskillable |
| Spartan Weaponry Unofficial | ✅ 1.2.4 | Community port. Epic Fight movesets need testing |
| Simply Swords | ✅ 1.70.2 | Brings Kotlin for Forge, Fzzy Config, Simply Tooltips |
| Epic Knights | ❌ | No 1.21.1 NeoForge file. Dropped |

### Threats (Phase 4)
| Mod | Result | Notes |
|-----|--------|-------|
| Ice and Fire: Community Edition | ✅ 2.2.2 | Needs Jupiter + Uranus (a **beta** library, so keep an eye on it) |
| L_Ender's Cataclysm | ✅ 3.33 | Needs Lionfish API + Curios |
| Mowzie's Mobs | ✅ 1.8.2 | |
| Mowzie's Cataclysm | ✅ 1.2.2 | Bridge between the two mods above |
| Alex's Mobs (Unofficial Port) | ⚠️ 1.22.17 | Community port; needs Citadel (Unofficial Port). **Never also install "Alex's Mobs Neo"** |
| Undead Unleashed – Continued | ✅ 2.0.6 | Dark-fantasy undead, a great fit for the theme |
| Threateningly Mobs | ⛔ | Blocks automatic downloads. Dropped |
| Mobs of Mythology | ✅ 3.1.0 | Needs AzureLib, SmartBrainLib |
| Fungal Infection: Spore | ⚠️ 2.2.0j | Adding it by name fails (CurseForge file labels seem off), but it adds fine as a dependency of **Spore Suite**. We'll pin the exact file |
| Spore Suite | ✅ 2.0.0 | Six Spore add-ons in one |
| SporeWithin | ❌ | Not found on CurseForge (may be Modrinth-only). Dropped; Spore Suite covers the role |
| Champions Unofficial | ✅ 21.1.1.7 | Elite mobs (Infernal Mobs replacement) |
| Enhanced Celestials | ✅ 6.0.2.6 | Blood moons and other lunar events |
| Scaling Health | ❌ | No 1.21.1 version. **Our custom mod handles this** (as planned) |

### World and exploration (Phase 4)
| Mod | Result | Notes |
|-----|--------|-------|
| Tectonic | ✅ 3.0.28 | Dramatic terrain |
| Terralith | ✅ 2.6.2 | More biomes. Needs Lithostitched |
| Dynamic Trees | ✅ 1.7.2 | Needs add-ons to support modded biomes; check in Phase 4 |
| When Dungeons Arise | ✅ 2.1.68 | |
| YUNG's Better Dungeons / Strongholds / Nether Fortresses / Ocean Monuments / Desert Temples / Jungle Temples / Witch Huts, YUNG's Bridges, YUNG's Extras | ✅ | All need YUNG's API |
| YUNG's Better Mineshafts | ❓ | Slug lookup failed. Retry with the correct name in Phase 4 |
| Dungeon Now Loading (port) | ✅ 2.11.6 | |
| Integrated Dungeons & Structures | ❓ | Slug lookup failed. Retry in Phase 4 |
| Lootr | ✅ 1.11.38 | Every player gets their own chest loot |
| Waystones | ✅ 21.1.48 | Needs Balm |
| Antique Atlas: Reborn | ✅ 1.0 | The same map style RLCraft used. **Preferred map** |
| Map Atlases | ✅ 7.0.1 | Backup map option |

### Not available, and dropped
| Mod | Why |
|-----|-----|
| Entity Culling | No 1.21.1 NeoForge file on CurseForge. Not needed; Sodium already does a lot of culling |
| Epic Knights | See Combat |
| SporeWithin | See Threats |
