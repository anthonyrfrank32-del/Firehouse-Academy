# Project Fireground Studio

The map editor for the developer of the game. Open the website, then Settings, then Project Fireground Studio.
After the first sign-in it also shows on the title screen of that device.

## Technical assessment (December 31, 2026)

| Question | Answer |
|---|---|
| Game engine | Our own. No Unity, Unreal or Roblox parts |
| Rendering | WebGL 2, straight from the browser. No library such as three.js |
| Language | Plain JavaScript, HTML and CSS. `source/build.py` puts about 90 files together into one page |
| Models | Every building, truck, tool and prop is made by code. Nothing is imported today |
| Map | Laid out by rules when the game starts: about 2,800 buildings, 43,000 trees and 52,000 small things. It is kept in memory for the whole visit |
| Physics and collision | Our own: grids for fire, smoke, heat, water and walking, box checks for vehicles, a street graph for driving |
| Hosting | Railway, one small web server, from the `fire-lab` branch |
| Database | None. The Studio saves files on the server's storage volume |
| Blender | Can work through GLB files. Import and export come in Phase 2 |
| Unity | Can read the same GLB exports. Scenes and scripts do not carry over |

What this means for the Studio: the game makes its map from rules, so the Studio saves a list of what is different from it.
The game puts that list on the map before each call. Crews, trucks and fires then meet the changed map like any other.

## Phase 1, in this version

- Select, move, rotate, scale, duplicate, copy, paste, delete, undo, redo
- Handles on the object, exact numbers, snapping, ground follow, grid
- Explorer with search, folders, groups, lock and hide. Inspector. Asset browser with pictures
- Draft saved on the device within a second, and on the server once storage is attached
- Versions, restore, project files, play your draft, go live
- Works with a mouse and keyboard, and with fingers on a phone

Not yet: roads, land and water, stations, truck parts, emergency lights, building insides, imported models, paths, dispatch areas.
A driveway or parking lot is painted on the ground and stays behind when its building moves. A stretched or tilted building is scenery without an inside.

## Settings on the server

| Name | What it does |
|---|---|
| `STUDIO_PASSWORD` | The owner's password, 10 or more characters. The Studio is locked without it. Changing it signs everyone out |
| `RAILWAY_VOLUME_MOUNT_PATH` | Set by Railway when a volume is attached. Without a volume the Studio keeps work on the device and can't go live |

Signing in sets a cookie the page can't read, good for 14 days. Eight wrong tries lock that address out for ten minutes.
Everything sent to the server is checked and cut down to what the map can use before it is stored.

## Files

- `source/src/5zsu.js` puts the changes on the map
- `source/src/5zsv.js` picking, moving, camera, keys
- `source/src/5zsw.js` panels, saving, versions, going live
- `server.mjs` serves the game and stores the maps

The game as it was before the Studio is commit `d31a213` (Beta 0.36.1).
