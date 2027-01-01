# Dungeonbound test build 0.1

This is a small playable combat and progression test. It is not a complete faithful recreation of Doomdepths. The supplied PDF confirms the basic sword values in data.js. Other item values, enemies, talents, formulas, class weighting, locations, rewards and progression are provisional test rules. Artwork is original procedural pixel art. Custom 100-floor progression is deferred.

## Start on Windows

1. Extract the ZIP to a folder.
2. Run start-windows.bat. It opens the game at http://localhost:8000 and requires Python 3.
3. Keep the command window open while playing. Close it to stop the local server.

If Python is unavailable, upload the extracted folder contents to a GitHub Pages repository and publish the folder containing index.html. The site needs no backend. You can also use any local static web server. Opening index.html directly may prevent JavaScript modules from loading.

## Test a run

Select an enemy, then Attack, Guard or use a talent. Each action gives surviving enemies a turn. Equip items from the pack, including a shield in the offhand slot. Two-handed weapons remove the shield. Collect rewards after clearing a room and continue through the boss to the next location. Choose a talent on level-up. The two locations repeat for testing.

Progress autosaves in browser storage. Refresh to check restoration. Export save downloads JSON and Import save restores it after confirmation. New run replaces the current save. Offline caching works after the first successful visit on HTTPS or localhost if service workers are supported.

## Files

- index.html and style.css provide the interface.
- src/data.js contains provisional content.
- src/combat.js contains damage calculations.
- src/engine.js manages turns, equipment, progression and rewards.
- src/render.js draws animated original pixel art.
- src/main.js connects the interface and local saves.
- sw.js caches the game for offline play.

## Automated checks

With Node.js 18 or later, run npm test in the extracted folder. The tests cover damage, equipment, saves, progression, resource checks, death and boss progression.

## Changes in 0.1

Initial playable test with two repeating locations, three-room encounters, equipment, class experience, selectable talents, local saves and animated canvas scenes. Full official data extraction and verification remain outstanding.
