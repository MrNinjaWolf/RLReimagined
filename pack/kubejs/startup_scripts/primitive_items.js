// Ashen Wilds — Primitive Age: items and the flint tool tier.
// Startup scripts run once when the game starts (changes need a full restart).
//
// The Unremembered wake with nothing. These are the first tools they can make:
// knap flint against stone into shards, twist grass into twine, bind them to sticks.

ItemEvents.toolTierRegistry(event => {
  // Same mining level as wood (can mine stone, not iron), but fragile.
  event.addBasedOnExisting('flint', 'wood', tier => {
    tier.uses = 40
    tier.speed = 2.5
    tier.attackDamageBonus = 0.5
    tier.enchantmentValue = 5
    tier.repairIngredient = 'minecraft:flint' // our own items don't exist yet at this point
  })
})

StartupEvents.registry('item', event => {
  // Materials
  event.create('ashenwilds:flint_shard')
  event.create('ashenwilds:plant_fiber')
  event.create('ashenwilds:twine')

  // Tools (all use the fragile 'flint' tier)
  event.create('ashenwilds:flint_knife', 'sword').tier('flint')
    .attackDamageBaseline(2.0).speedBaseline(-1.6)
  event.create('ashenwilds:flint_hatchet', 'axe').tier('flint')
  event.create('ashenwilds:flint_pickaxe', 'pickaxe').tier('flint')
  event.create('ashenwilds:flint_shovel', 'shovel').tier('flint')
  event.create('ashenwilds:flint_hoe', 'hoe').tier('flint')
})
