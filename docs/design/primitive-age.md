# The Primitive Age (Age I start)

**Goal:** the first 10–20 minutes should feel desperate and hands-on, like RLCraft's no-tree-punching start, but with Ashen Wilds' own items and tone.

**Built with:** KubeJS scripts (no extra mods), so multiplayer servers can download everything automatically.

| File | What it does |
|------|--------------|
| `pack/kubejs/startup_scripts/primitive_items.js` | Creates the items and the "flint" tool tier |
| `pack/kubejs/server_scripts/primitive_age.js` | Rules, drops, knapping, recipes, tags. **All the tuning numbers are at the top of this file** |
| `pack/kubejs/client_scripts/tooltips.js` | Hint tooltips |
| `pack/kubejs/assets/ashenwilds/` | Textures and English names |
| `tools/gen_textures.py` | Regenerates the textures from the pixel maps inside it |

## How a new player gets started

```
grass ──(break)──► plant fiber ──(3)──► twine
gravel ─(break)──► flint ──(right-click stone)──► 2 flint shards  (30% chance it shatters instead)
leaves ─(break)──► sticks

flint shard + stick                    → Flint Knife     (2x2 grid)
flint shard + twine + stick            → Flint Hatchet   (2x2 grid)
hatchet → logs → planks → crafting table
crafting table → Flint Pickaxe / Shovel / Hoe → stone tools → ...
```

## Rules

| Rule | Detail |
|------|--------|
| **No log drops by hand** | Logs broken without an axe drop nothing. You see the message *"Your bare hands are no match for the old wood. Find something sharp."* |
| **No wooden tools** | Their recipes are removed. Flint tools take their place |
| **Knapping** | Right-click stone or cobblestone while holding flint. 70% chance: 2 flint shards. 30%: *"The flint shatters into useless dust."* Half-second cooldown |
| **Plant fiber** | Grass and ferns: 25% chance by hand, 60% with a knife (any sword) |
| **Extra sticks** | Leaves: 15% chance of an extra stick (not when using shears) |
| **Extra flint** | Gravel: 12% extra chance of flint (on top of vanilla's 10%) |
| **Flint tools** | Same mining level as wood (they can mine stone), but only **40 uses**. Repair with flint |
| **Twine → string** | 2 twine = 1 string, for an early bow or fishing rod |

## Known gaps / ideas for later
- **Dynamic Trees** (Phase 4) turns trees into branch blocks, so the "no logs by hand" rule must also cover branches.
- Planks could take an axe (2 planks by hand, 4 with a hatchet), like a saw.
- Textures are simple placeholder pixel art. A polish pass is planned for Phase 8.
- The FTB Quests tutorial chapter (Phase 7) should walk new players through this chain.
