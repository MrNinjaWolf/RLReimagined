// Ashen Wilds — hint tooltips for the Primitive Age.
// Client scripts can be reloaded with F3 + T.

ItemEvents.modifyTooltips(event => {
  event.add('minecraft:flint', [Text.gray('Strike it against stone (right-click) to knap sharp shards.')])
  event.add('ashenwilds:flint_shard', [Text.gray('Sharp enough to cut. Bind it to a stick.')])
  event.add('ashenwilds:plant_fiber', [Text.gray('Pulled from grass. A knife gathers more.')])
  event.add('ashenwilds:twine', [Text.gray('Rough cord for binding tools.')])
})
