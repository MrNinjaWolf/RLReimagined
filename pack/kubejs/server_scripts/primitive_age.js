// Ashen Wilds — Primitive Age: rules, drops and recipes.
// Server scripts can be reloaded in-game with /reload.
//
// Rules:
//  - Logs drop nothing unless cut with an axe (bare hands just bruise).
//  - Right-click stone with flint to knap it into sharp shards (it can shatter).
//  - Grass drops plant fiber (more often with a knife); leaves drop extra sticks;
//    gravel gives up a little more flint.
//  - Wooden tools are gone: the first tools are flint.

const FLINT_KNAP_SUCCESS = 0.7   // chance a knap gives shards instead of shattering
const FLINT_KNAP_SHARDS = 2      // shards per successful knap
const KNAP_COOLDOWN_TICKS = 10

const FIBER_CHANCE_HAND = 0.25
const FIBER_CHANCE_KNIFE = 0.6
const LEAF_STICK_CHANCE = 0.15
const GRAVEL_EXTRA_FLINT_CHANCE = 0.12

const GRASSES = ['minecraft:short_grass', 'minecraft:tall_grass', 'minecraft:fern', 'minecraft:large_fern']
const KNAPPING_SURFACES = ['c:stones', 'c:cobblestones']

const blockHasTag = (levelBlock, tag) => levelBlock.block.hasTag(tag)
// The tool is null when a block breaks with no one holding anything (explosions, commands...).
const toolHasTag = (tool, tag) => tool != null && !tool.isEmpty() && tool.hasTag(tag)

const tellActionBar = (entity, message) => {
  if (entity && entity.isPlayer()) entity.setStatusMessage(Text.of(message).darkGray().italic())
}

// ---------------------------------------------------------------- drops
BlockEvents.drops(event => {
  const { block, tool } = event

  if (blockHasTag(block, 'minecraft:logs')) {
    if (!toolHasTag(tool, 'minecraft:axes')) {
      event.itemEntities.clear()
      tellActionBar(event.entity, 'Your bare hands are no match for the old wood. Find something sharp.')
    }
    return
  }

  if (GRASSES.includes(block.id)) {
    const chance = toolHasTag(tool, 'minecraft:swords') ? FIBER_CHANCE_KNIFE : FIBER_CHANCE_HAND
    if (Math.random() < chance) event.addItem('ashenwilds:plant_fiber')
    return
  }

  if (blockHasTag(block, 'minecraft:leaves') && !toolHasTag(tool, 'c:tools/shear')) {
    if (Math.random() < LEAF_STICK_CHANCE) event.addItem('minecraft:stick')
    return
  }

  if (block.id === 'minecraft:gravel' && !event.containsItem('minecraft:flint')) {
    if (Math.random() < GRAVEL_EXTRA_FLINT_CHANCE) event.addItem('minecraft:flint')
  }
})

// ---------------------------------------------------------------- knapping
BlockEvents.rightClicked(event => {
  const { item, block, player } = event
  if (String(event.hand) !== 'MAIN_HAND') return
  if (item.id !== 'minecraft:flint') return
  if (!KNAPPING_SURFACES.some(tag => blockHasTag(block, tag))) return
  if (player.cooldowns.isOnCooldown(item.item)) { event.cancel(); return }

  item.shrink(1)
  player.cooldowns.addCooldown(item.item, KNAP_COOLDOWN_TICKS)
  const { x, y, z } = block
  if (Math.random() < FLINT_KNAP_SUCCESS) {
    player.give(`${FLINT_KNAP_SHARDS}x ashenwilds:flint_shard`)
    event.server.runCommandSilent(`playsound minecraft:block.stone.hit block @a ${x} ${y} ${z} 1 1.4`)
  } else {
    tellActionBar(player, 'The flint shatters into useless dust.')
    event.server.runCommandSilent(`playsound minecraft:block.glass.break block @a ${x} ${y} ${z} 0.6 1.6`)
  }
  event.cancel()
})

// ---------------------------------------------------------------- recipes
ServerEvents.recipes(event => {
  // No wooden tools: you need flint first.
  ;['pickaxe', 'axe', 'sword', 'shovel', 'hoe'].forEach(t => event.remove({ output: `minecraft:wooden_${t}` }))

  const FIBER = 'ashenwilds:plant_fiber'
  event.shapeless('ashenwilds:twine', [FIBER, FIBER, FIBER]).id('ashenwilds:twine')

  // Knife and hatchet fit in the 2x2 inventory grid (no crafting table yet).
  event.shaped('ashenwilds:flint_knife', ['F', 'S'], {
    F: 'ashenwilds:flint_shard', S: 'minecraft:stick'
  }).id('ashenwilds:flint_knife')

  event.shaped('ashenwilds:flint_hatchet', ['FT', 'S '], {
    F: 'ashenwilds:flint_shard', T: 'ashenwilds:twine', S: 'minecraft:stick'
  }).id('ashenwilds:flint_hatchet')

  // The rest need a crafting table.
  event.shaped('ashenwilds:flint_pickaxe', ['FTF', ' S ', ' S '], {
    F: 'ashenwilds:flint_shard', T: 'ashenwilds:twine', S: 'minecraft:stick'
  }).id('ashenwilds:flint_pickaxe')

  event.shaped('ashenwilds:flint_shovel', ['F', 'T', 'S'], {
    F: 'ashenwilds:flint_shard', T: 'ashenwilds:twine', S: 'minecraft:stick'
  }).id('ashenwilds:flint_shovel')

  event.shaped('ashenwilds:flint_hoe', ['FF', 'T ', 'S '], {
    F: 'ashenwilds:flint_shard', T: 'ashenwilds:twine', S: 'minecraft:stick'
  }).id('ashenwilds:flint_hoe')

  // Twine can stand in for string in a pinch (bows, fishing rods).
  event.shapeless('minecraft:string', ['ashenwilds:twine', 'ashenwilds:twine']).id('ashenwilds:string_from_twine')
})

// ---------------------------------------------------------------- tags
ServerEvents.tags('item', event => {
  event.add('minecraft:swords', 'ashenwilds:flint_knife')
  event.add('minecraft:axes', 'ashenwilds:flint_hatchet')
  event.add('minecraft:pickaxes', 'ashenwilds:flint_pickaxe')
  event.add('minecraft:shovels', 'ashenwilds:flint_shovel')
  event.add('minecraft:hoes', 'ashenwilds:flint_hoe')
})
