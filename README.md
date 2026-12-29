# Dungeonbound — Rebuild Preview 0.2

A mobile-first, offline-first browser dungeon roguelite prototype. This is an original game inspired by broad turn-based roguelite conventions; it does not use Doomdepths code or assets.

## Run locally
Open `index.html` in a modern browser. For service-worker/offline testing, serve the folder over HTTPS or localhost. GitHub Pages provides HTTPS automatically.

## Publish free with GitHub Pages
Upload the contents of this folder (not the ZIP) to the root of a public GitHub repository. In Settings → Pages, choose Deploy from a branch, `main`, `/(root)`, then Save.

## Included in this preview
- Responsive mobile/desktop game interface with pixel-art dungeon scene.
- Turn-based attacks, active abilities, healing potions, enemies, elites and a floor guardian.
- 100-floor progression model; each floor has a guardian. Cleared floors remain cleared.
- After defeating a guardian, stay to farm or descend. Revisit previously cleared floors.
- Random weapon loot with five rarity tiers.
- Ability discovery, Ability Points, learning/upgrading abilities and attribute allocation.
- Weapon vault: starts with one slot and gains one slot at each cleared 10-floor milestone (up to 10).
- Local autosave and service-worker caching for offline launch after the first successful online visit.

## Important limitations
- This is a playable systems/UI preview, not a finished 100-floor content release. Enemy variety, balancing, sound, animation, maps, events and item affixes need substantial expansion.
- Saves are local to the browser/device. Cloud backup and cross-device sync are not implemented.
- Browser storage can be erased by clearing website data. Export/import backup is a planned improvement.
- The included generated scene is decorative battle art; individual combat sprites and animated effects are not yet separated into reusable assets.
- The prototype uses no paid services. Google Fonts is optional online typography; the game remains readable with system fallback fonts.
