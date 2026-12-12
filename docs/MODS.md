# Ashen Wilds — Mod List & Verification

This is the working list of mods: what's **in the pack now**, and what's **planned** for later phases.
Every planned mod was checked on 2026-12-12 by asking packwiz to add it from CurseForge for **Minecraft 1.21.1 + NeoForge**.

Status key:
- ✅ **Works:** CurseForge has a 1.21.1 NeoForge file, and packwiz can add it
- ⚠️ **Works, with a catch:** available, but read the note
- ❌ **Not available:** no 1.21.1 NeoForge file on CurseForge, so we need a replacement

---

## In the pack now (Phase 1 — skeleton)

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

**Tested:** a NeoForge 21.1.268 dedicated server with these mods starts in about 5 seconds with no mod errors.

---

## Planned mods — verification results

### Survival core (Phase 2)
| Mod | Result | Notes |
|-----|--------|-------|
| Tough As Nails | ✅ 10.1.0.13 | Thirst + temperature. Needs GlitchCore |
| Serene Seasons | ✅ 10.1.0.3 | Same developers and library (GlitchCore) as Tough As Nails |
| First Aid New | ✅ 1.3.7 | Limb damage |
| No Tree Punching Remastered | ✅ 1.1 | Primitive early game |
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
| Threateningly Mobs | ✅ 1.1.2 | |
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
