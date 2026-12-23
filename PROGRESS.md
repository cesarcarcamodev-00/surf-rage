# Progress

Last updated: 22 December 2026. How to play, host and build is in `README.md`.

## Continue on another PC

1. Copy the project folder. Leave out `node_modules`, `dist` and `release`; they are rebuilt.
2. Install Node.js, then run `npm install` and `npm run build` in the folder.
3. Open `index.html` to play solo, or run `npm run friends` to host on Wi-Fi.
4. To host online, also install cloudflared, then run `npm run online`.

The project is on GitHub (`cesarcarcamodev-00/surf-rage`); every push to `main` publishes the game.

## Done

- Solo game: 8 riders, 3 laps, wave physics, kicks, hit reactions, ragdolls, earned boost
- Women and men riders, a mix of rivals, three difficulty levels
- Graphics presets from Low to Extreme, FPS counter, optional hold at 60 fps (`#holdFrameRate` in `src/main.js`)
- Four detail levels for riders and bikes (distant, middle, standard, close-up); distances are in `MODEL_RANGE` in `src/main.js`. The middle level halves the triangles but saves only about 0.6 ms, so triangles are not the bottleneck
- Known limit: on a slow or hot laptop lower resolution alone cannot always reach 60. The cost is spread over many draws (riders are drawn again for shadows and the mirror), with no single cause left to remove
- Change the resolution only before a frame is drawn: it wipes the canvas, which shows as a blink
- Three looks: Film sunset (default, the one to build on), Film day, Bright (the original colours). All their numbers are in `src/looks.js`; a new look is one more entry there.
- Wet skin, hair, cloth and hulls in the film looks: beads, trickles and sheen (`WET_GLSL` in `src/Helpers/ShaderHelpers.js`, amount per rider in `Racer.damp`)
- Palms, bushes and ferns with cut-out leaves that glow against the sun: shapes in `src/Helpers/PlantHelpers.js`, leaf picture in `createLeafTexture`, planting in `src/world.js`
- Boulders and beach stones (`src/Helpers/RockHelpers.js`), layered cliffs (`ROCK_GLSL` in `src/Helpers/ShaderHelpers.js`) and sand with ripples, grains and a wet edge (`Terrain.createMesh` in `src/world.js`)
- One looping song from the `music` folder per race, picked at random, with the built-in tune when it is empty (`src/songs.js`, list made by `npm run songs`)
- Phone controls: Go, Kick, Boost, and tilt or button steering
- Spanish: texts in `src/es.js`, chosen on the menu or in the settings
- Races for two to four people (prototype): lobby with a Ready button, shared clock, prediction of the other bikes, kicks judged by the server, rematch, computer takeover when a player leaves, added delay for testing
- Leaving the track: a short countdown and a shortcut check, solo and online (`OFF_COURSE` in `src/racer.js`); each device judges its own rider
- Tracks with real corners for drifting, written as corners with a radius (`roundCorners` in `src/Helpers/TrackHelpers.js`)
- Nicknames, typed in the lobby and shown above every bike in online races (`Hud.setTags` in `src/hud.js`)
- Online hosting through a Cloudflare quick tunnel, and `npm run pack` for a folder that runs on any PC

## Not tested yet

- A real Cloudflare link. The first try failed because the network blocked UDP. The tunnel now uses TCP, which has only been tested with a stand-in for Cloudflare.
- Any real phone, solo or online: speed, tilt, touch, heat
- More than two separate devices racing each other. Four players have only been tried as four game windows on one PC.

## Measured (two browsers on one PC)

| Added delay | Typical position error of the other bike | Kick confirmed after |
| --- | --- | --- |
| None | under 0.1 m | 0.05 s |
| 100 ms | 0.15 m | 0.17 s |
| 150 ms | 0.3 m | 0.2 s |
| Rough | 0.3 m | 0.23 s |

38 of 39 landed kicks were accepted, and both screens agreed on every knock-off.

Known issue: with the PC overloaded by two copies of the game, updates sometimes stalled for 1 to 2 seconds. This did not happen when the PC was less busy. Watch for it on phones.

## Next

1. Race over a real Cloudflare link.
2. Try it on two phones. Do kicks feel fair at 100 and 150 ms?
3. If they do: up to 8 players, rooms with a code, reconnecting after a drop, computer riders in online races.
4. For a permanent address: a small online server near the players, instead of the tunnel.

Style, next in this order: soft clouds with depth, a film-style HUD.

## Decisions to keep

- Each device simulates its own bike. The server alone decides whether a kick counts and what it costs.
- Waves depend only on the shared clock (`src/waves.js`), so every player sees the same water.
- Solo must keep working by opening `index.html`, with no server.
- Online there is no slow motion and no pausing.
- The server hands out only the game's own files. In online mode it listens only on its own PC, behind the tunnel.
- The server uses no packages besides Node.js itself.
- Numbers shared by game and server are in `src/net/rules.js`.
- Helper functions go in `src/Helpers/`, never in feature files.

There are no automated tests in the project. The checks so far were temporary scripts driving Chrome.
