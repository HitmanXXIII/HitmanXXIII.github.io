# Dungeonbound — Version 1 prototype

A free, original, browser-based turn-based dungeon RPG prototype.

## Included
- Single-player, turn-based combat
- Three starting classes (Warrior, Rogue, Mage)
- 100-floor progression structure
- Boss clears persist; revisit cleared floors
- Continue exploring after boss victory
- Character levels and ability-point learning pool
- Weapon drops, rarity tiers, equipment inventory
- Deliberate permanent weapon vault deposits
- Local autosave using browser storage
- PWA service worker for offline caching when hosted over HTTPS

## Run locally
Open `index.html` in a modern browser for a basic test. Local-file mode may not support PWA installation/offline service-worker caching.

## Free online hosting + offline use
1. Create a free GitHub account (if needed).
2. Create a **public** repository, e.g. `dungeonbound`.
3. Upload `index.html`, `manifest.json`, and `sw.js` to the repository root.
4. In repository Settings → Pages, deploy from the `main` branch / root.
5. Open the HTTPS GitHub Pages URL in Safari on iPhone.
6. Use Share → Add to Home Screen. Open it once while online so the app assets are cached.
7. After that, the game shell and included assets can load offline.

Cloud save is not included yet. This first test build saves locally on the device. Optional cloud backup can be added later using a free-tier backend, but free tiers have quotas and may change; no paid service is required for this local/offline prototype.

## Current prototype limitations
This is a mechanics test, not a balanced or content-complete release. It uses emoji placeholders rather than finished pixel sprites. Combat, loot tables, ability balance, class bonuses and progression numbers are temporary. The prototype's 100-floor structure is present, but enemy and item variety is intentionally small.

## Notes
- Progress is stored in browser local storage. Clearing Safari website data can erase local progress.
- Do not rely on this prototype for permanent saves until cloud backup/export is added.
- The code and content are newly written and do not include Doomdepths assets or source code.
