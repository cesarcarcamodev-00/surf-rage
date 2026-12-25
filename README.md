# Surf Rage

Water bike combat racing in the browser. Eight riders, three laps, two tracks, kicking allowed.

Open `index.html` in Chrome, Edge or Firefox to play. No server is needed.

| Key | Action |
| --- | --- |
| W A S D or arrows | Ride |
| Q / E | Kick left / right |
| Space | Kick the nearest rival |
| Shift | Boost (you have to earn it, see below) |
| C | Change camera |
| V | Change look |
| R | Put the bike back on course |
| M / N | Mute all / music only |
| F | FPS counter |
| Esc | Pause |

Gamepads work too: triggers for throttle and brake, bumpers to kick, A to boost.

## Tracks

**Island Bay** winds between green islands. **Canal City** follows the canals of a big city, under its bridges. **Cypress Swamp** is the hard one: 14 corners in left-right S-curves, with patches of floating leaves that slow you down unless you boost through. Each race picks one at random, never the same one three times running; online the server picks it for everyone. A lap takes about a minute. All mix straights for the ramps with corners long enough to charge a drift.

## Riders and fights

Pick a woman or a man on the menu; rivals are a mix. There are nine sets of colours, one of them for Honduras: blue and white, with a flag sticker behind the seat.

A kick only counts if the boot reaches the other rider. Tap quickly to kick two or three times a second. Where it lands matters: head hits hurt most, arms and legs least. Hits stun the rider and can tear a hand off the bars. At zero balance they fall, often clinging on for a moment first. Fast crashes between bikes and into obstacles also cost balance.

### Timing

- **Perfect kick**: kick while level with a rival. The Kick sign turns gold. It hits almost twice as hard as an ordinary kick and cannot be dodged. A kick far from level does little and makes you wobble.
- **Counter**: a rival about to kick you turns the sign red. Kick towards them before the boot lands: you take no hit, they lose their balance, and your kick lands with full force. Against friends there is no warning; whoever kicks back within the first moment of the other's kick wins.
- **Drift**: hold a hard turn and the bike starts to slide and charge. A small circle beside the rider fills up: blue while it charges, gold when it is full, pink just before it is lost. Steer out while it is gold for the longest burst of speed. Hold on too long and you lose speed instead.

Easy rivals wait for you, never dodge, and forgive bad timing. Normal rivals wait a little, chase when you pull away, and sometimes dodge. Hard rivals never wait, chase hardest, and also counter. The values are in `src/skills.js` and at the top of `src/main.js`.

## Staying on course

A low, see-through band on the water joins the cones, red on the left and yellow on the right, so the limits show through every bend. Swinging wide past the cones is fine for a moment. After a second off the track a small curve appears and runs down; get back within its 3 seconds, or you are put back where you left. The time returns while you ride on the track. Coming back more than 30 m further along than you rode is a shortcut, and puts you back as well. **R** also returns you to where you left. The clock waits two seconds after a kick. Computer rivals are exempt: they follow the track. The values are in `OFF_COURSE` in `src/racer.js`.

After a fall outside the cones, or one that leaves the bike facing the wrong way, you start again on the track, level with where you crashed and facing forwards. A fall on a shortcut gains nothing.

## Earning boost

| Move | Boost |
| --- | --- |
| Kick / perfect kick / counter / knock-off | 5 / 8 / 10 / 32 |
| Payback: knock off the last rival who hit you | 22 extra |
| Dodge a rival's kick | 15 |
| Pass a rival closely without touching | 9 |
| Slipstream | 5 every 0.7 s |
| Drift / perfect drift | 7 / 14 |
| Skim past a buoy | 7 |
| Big air | 13 per second in the air |
| Sideflip off a ramp, landed upright | 20 a turn |
| Boost cell / sky cell past a ramp (one for normal jumps, one farther and higher for fast ones) | 16 / 26 |

Different moves within five seconds build a combo worth up to double. The values are in `src/boost.js`.

## Your own music

1. Put songs in the `music` folder. MP3 and M4A play everywhere; OGG, WAV and FLAC depend on the browser.
2. Run `npm run songs`. It writes `music/songs.js`, the list the game reads, because a web page cannot look inside a folder.
3. Reload the page.

On GitHub Pages step 2 is not needed: push the songs, or upload them into `music` on the GitHub website, and the list is refreshed when the site is published.

Each race gets one song, picked at random and looped until you leave the race. Every song gets its turn before any comes back. Loops of 2, 4, 8, 16, 32 or 64 bars (in 4/4, at a whole BPM from 60 to 200) repeat exactly on the beat. Loops have no gap, except when `index.html` is opened from disk. With an empty folder the built-in tune plays. Sound effects stay above the kick drum and bass, and dip a little on each kick; `BASS_ROOM` and `DUCK` in `src/audio.js` set how much. At the finish the song goes muffled in slow motion and bursts back on its next bar, just as your place appears. Against friends the race stays at normal speed, because all share one clock.
`npm run build` and `npm start` also refresh the list. The race server reads the folder itself, so there step 2 is not needed.
On a public site anyone can download the songs, so use music you are allowed to share. GitHub refuses files over 100 MB, or over 25 MB when uploaded on its website.

## Publishing on GitHub Pages

1. Put the project in a GitHub repository, on the `main` or `master` branch.
2. In the repository, open Settings, then Pages, and set Source to **GitHub Actions**. This is needed once.
3. Push. `.github/workflows/pages.yml` builds the game, lists the songs and publishes. The Actions tab shows progress and the address.

If the first push came before step 2, open the Actions tab and run **Publish game** again. Racing friends does not work from there, because it needs the race server.

## Playing on a phone

Host the folder on an https address (GitHub Pages works) and open it in the phone's browser. Hold the phone upright or sideways; the camera and buttons adapt.

- Hold **Go** to ride. The gas stays on for half a second after you let go. Use the left and right buttons to turn.
- **Kick** hits the nearest rival and lights up when one is in reach. Press **Go** twice quickly and hold to boost. Boost you earn while holding keeps it going; once it runs empty, press twice again. **Go** has a gold edge when there is boost to use, and turns gold while boosting. The turquoise arc under the bike shows how much boost is left; it brightens while boosting and is hidden when there is none. If you are already riding, lift and press again.
- To kick, lift your thumb from **Go**, tap **Kick** and come back: the bike does not slow down. Sliding from **Go** onto **Kick** works too, and keeps a boost going.
- Settings, Steering, can swap the arrows for a **Joystick**: put your left thumb anywhere in the lower left corner and slide it sideways; the farther, the sharper the turn. Or steer by tilting the phone like a steering wheel, with its own sensitivity. Set Speed to **Rides by itself** to free a thumb: **Brake** and **Boost** buttons then replace **Go**.

Browsers only allow tilt on https pages. Elsewhere the steering buttons appear by themselves.
On an iPhone, use Share, then Add to Home Screen, to play without the browser bars.

## Racing friends (prototype)

Two to four players, on the same Wi-Fi or over the internet.

Type a nickname in the lobby; it shows above your bike in the bike's colour, in the standings and in the results of the others, and is remembered. Without one you go by the name of your bike's colours.

Each rider presses **Ready**. The race starts as soon as everyone is ready, or 20 seconds after two are and nobody is still racing. Whoever joins during a race waits in the lobby for the next one.

### Same Wi-Fi

1. Run `npm run friends` on the computer. If Windows asks, allow Node.js on private networks.
2. Open the address it prints on every device, and press **Race friends** on each.
3. Press **Ready** when everyone is in.

### Over the internet, from any PC

1. Run `npm run pack`, then copy the folder `release/surf-rage-server` to the PC that will host.
2. On that PC, install Node.js and cloudflared once. The commands are in the folder's `READ ME.txt`.
3. Double-click `Start online.cmd` and share the link it shows. Every player opens that link. In that window, **R** restarts the server with a new link and **Q** stops it.

This uses a free Cloudflare quick tunnel, meant for testing: anyone with the link can join, and the link changes on every start. The page is https, so phones can tilt to steer. After changing the game, pack and copy again. To host from this folder instead, use `npm run online`.

If the link does not appear, the window says why. The tunnel uses TCP port 7844, because many networks block cloudflared's default (QUIC, over UDP). If a network blocks that port too, try another one, such as a phone hotspot.

### On Render, without your PC

The game also runs as a Render web service: https://surf-rage.onrender.com. Everyone opens that address.

- Settings: Node, branch `main`, build command `echo ok`, start command `node server/server.js`.
- Pushing to `main` updates it, and ends any race in progress.
- On the free plan it sleeps after 15 minutes without players. The next visit takes about a minute.

### Voice chat

**Turn voice on** in the lobby, or the microphone button in the race, lets friends talk. It starts switched off, and only riders who turned it on are connected. In the lobby and after the finish everyone sounds the same; in the race voices are clear up to 25 m, fade out until 120 m, and come from the side the rider is on (`src/Helpers/VoiceHelpers.js`). The button in the race mutes only you.

- Browsers only allow the microphone on https: Render and the online link work, plain Wi-Fi does not.
- Sound goes straight between the devices (WebRTC), not through the server, so they learn each other's internet address. A public Google server (STUN) helps them find each other and sees the address too, but no sound.
- Some networks, mobile data most of all, do not allow a direct connection. The lobby says so. It would take a relay (TURN) server to solve.

### Good to know

The lobby can add delay (50, 100, 150 ms, or Rough with sudden stalls) to feel what an internet race would be like. The race shows the measured ping. Over Wi-Fi the page is not https, so phones steer with the buttons instead of tilting.

Each device simulates its own bike, so steering never waits for the network. The other bikes are predicted. The server decides whether a kick landed and what it cost. The race does not pause for anyone, and if a player leaves, the computer rides on for them.

## Settings

Open Settings from the menu or the pause screen. Choices are saved in the browser.

- **Language**: English or Spanish, with the EN | ES switch at the top right of the menu, not in the settings.
- **Look**: Film sunset (low golden sun, the default), Film day (natural afternoon with haze), Bright or N64 (about 240 lines of big pixels, 15 bit colour, thick haze and plain water; it ignores the quality settings). In the film looks riders and bikes get wet from spray, landings and falls, and dry slowly.
- **Auto** starts from what the graphics card looks capable of and steps down if frames are slow. It never steps up past High. It remembers where it ended; press Auto again to start over.
- After a change of graphics the game takes a second or so to find a sharpness that holds the frame rate. The corner of the settings shows "Adjusting…" and then the frame rate and sharpness it ended with.
- **Lowest** is for phones that struggle: simpler models, fewer plants, a still sky and no shadows or reflections.
- **Low, Medium, High** suit integrated graphics up to mid-range cards.
- **Ultra, Extreme** are for dedicated cards: up to 8x antialiasing, 8K shadows with tree shadows, finer bike and rider models, full-size water mirror, four times the spray and three times the plants.
- Resolution goes to 200%, which renders above native and scales down for a sharper picture. It is capped at about 34 megapixels.
- **Hold frame rate** (on by default) lowers resolution when a race runs under 60 fps or the frame limit, or when many single frames come late, leaving a little room for splashes. If that does not help it undoes the change and tries again later. Turn it off to keep the exact resolution you chose.
- **Frame limit** (none on computers, 60 on phones by default) keeps a phone cooler and saves battery. It uses the nearest rate that fits the screen evenly: 40 gives 40 on a 120 Hz screen, 45 on 90 Hz, 36 on 144 Hz and 30 on 60 Hz.

## Changing the game

What is done, what is untested and what comes next is in `PROGRESS.md`.

`npm install`, then `npm start` serves http://localhost:5173 and rebuilds on every reload.
`npm run build` writes `dist/game.js`, which is what `index.html` loads.

- `src/waves.js`: wave set shared by the ocean shader and the physics
- `src/racer.js`: bike physics, kicks, collisions
- `src/bodies.js`: sculpted men and women, swimwear, hair, skeletons
- `src/rider.js`: riding and kick animation, hit reactions, ragdoll
- `src/Helpers/PhysicsHelpers.js`: impulses and contacts between bikes
- `src/looks.js`: colours, sun, haze and film grade of each look
- `src/tracks.js`: the shape of each track, with its ramps, boost cells and islands
- `src/skills.js`: timing of kicks, counters and drifts
- `src/world.js`: course, ground, scenery, ramps
- `src/city.js`: houses, bridges, streets and canals of the city track
- `src/touch.js`: phone controls
- `src/songs.js`: picks a song of the `music` folder for each race and loops it; `server/songs.js` makes the list
- `src/es.js`: Spanish texts; `src/i18n.js` applies them. Text missing there stays in English
- `src/net/`: racing friends: lobby, server link, voices, prediction of the other bikes, shared rules
- `server/`: race server: serves the game, runs the shared clock, judges kicks
- `src/ai.js`: rivals; difficulty values are in `src/main.js`
- `src/settings.js`: graphics options and presets
