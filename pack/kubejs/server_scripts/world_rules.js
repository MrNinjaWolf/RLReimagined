// Ashen Wilds — world rules that keep the pack brutal.

ServerEvents.loaded(event => {
  // Always Hard. (Reset every time the world loads, so it can't be lowered for long.)
  event.server.runCommandSilent('difficulty hard')
})
