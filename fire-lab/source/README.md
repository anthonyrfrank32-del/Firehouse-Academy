# Project Fireground: how the source is laid out

The live page is `fire-lab/public/index.html`. It is built from the pieces in `src/`.

## How to work on it

1. Install [Git](https://git-scm.com), [Python 3](https://www.python.org) and a text editor such as VS Code. [Node](https://nodejs.org) is optional: with it, the build catches typing mistakes.
2. Get the code and make your own branch, so nothing you try touches the live game:

   ```
   git clone https://github.com/anthonyrfrank32-del/firehouse-academy
   cd firehouse-academy
   git checkout fire-lab
   git checkout -b my-changes
   ```
3. Change a file in `fire-lab/source/src`.
4. Build it: `python fire-lab/source/build.py` (on a Mac, `python3`).
5. Open `fire-lab/public/index.html` in Chrome and play it.
6. Save your work: `git add -A`, then `git commit -m "what I changed"`, then `git push -u origin my-changes`.

**Railway puts whatever is on the `fire-lab` branch live.** Merge your branch into `fire-lab` only when you want players to have it.

Never edit `public/index.html` by hand. The next build writes over it.

## What is where

| File | What is in it |
|---|---|
| `1.html` | Page, menus, colors, front page text |
| `2.js` | Furniture and materials for the house |
| `2b.js`, `2c.js`, `2f.js` | Every other building: sizes, rooms, doors, windows, furniture layout |
| `2e.js`, `5u.js` | Building setup choices (Type I to V, roof, occupancy, sprinklers) |
| `3.js` to `3e.js` | The fire itself: air, heat, smoke, wall cavities, collapse, what things are made of |
| `4.js` | Drawing: light, textures, the pixel look |
| `5.js` | Hose streams, camera, frame drawing |
| `5b.js`, `5k.js`, `5n.js` | Patients, care and injuries |
| `5c.js` | The list of calls and how each fire starts |
| `5d.js` | Streets, neighbors, trees, traffic, people |
| `5e.js`, `5r.js`, `5s.js`, `5t.js` | Rigs, crews, orders, command board, mayday, ladders |
| `5m.js` | Fire truck and firefighter models, and the paint sheet for stripes and lettering |
| `5f.js` | Teaching slides |
| `5g.js` | Front page scene |
| `5v.js`, `5w.js` | Sprinklers, standpipes, alarms |
| `5y.js` | Car fires |
| `5zc.js` | Command view, unit list, order panel |
| `2g.js` | Which building is at which address, and the bigger buildings |
| `5zd.js`, `5ze.js` | The outside of every building on the map |
| `5zf.js`, `5zfw.js`, `5zwh.js` | The map: streets, freeways, trees, hills |
| `5zg.js` | Open world: calls coming in, sending units, traffic |
| `5zcb.js`, `5zcc.js` | Medical, crash and other calls that are not fires |
| `5zin.js` | Rooms and furniture you see inside every building |
| `5zfe.js` | Fire that spreads outside: grass, cars, sheds, neighbors |
| `5zrv.js`, `5zrf.js`, `5zrx.js` | Roof work, and fire coming through the roof |
| `5zdg.js` | Deck guns |
| `5zn.js` | Main menu and the "What's new" list |
| `6.js` | Buttons, keys and the main loop |

## Easy first changes

- **Unit names and tank sizes:** in `5e.js`, find `const RIGS=`. `n` is the name, `cap` is gallons, `pcap` is pump gpm.
- **Firefighter names:** in `5r.js`, look for `Alvarez` in the name list.
- **A new call:** in `5c.js`, copy one of the lines in the call list and change its name, text and where it lights.
- **Colors of the menus:** in `1.html`, find `:root`. `--red` is the main accent.
- **Words on a teaching slide:** in `5f.js`, find `const SLIDES`.

- **"What's new" on the front page:** in `5zn.js`, find `const NEWS=`.
- **Room colors:** in `5zin.js`, find `const FC=`.

Change one thing, build, reload, and check it before you change the next one. A new file has to be added to the `ORDER` list in `build.py`.
