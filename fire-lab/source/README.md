# Project Fireground: how the source is laid out

The live page is `fire-lab/public/index.html`. It is built from the pieces in `src/`.
Run `bash build.sh` after a change, then commit both the piece you changed and `public/index.html`.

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
| `6.js` | Buttons, keys and the main loop |

## Easy first changes

- **Unit names and tank sizes:** in `5e.js`, find `const RIGS=`. `n` is the name, `cap` is gallons, `pcap` is pump gpm.
- **Firefighter names:** in `5r.js`, look for `Alvarez` in the name list.
- **A new call:** in `5c.js`, copy one of the lines in the call list and change its name, text and where it lights.
- **Colors of the menus:** in `1.html`, find `:root`. `--red` is the main accent.
- **Words on a teaching slide:** in `5f.js`, find `const SLIDES`.

Change one thing, build, reload, and check it before you change the next one.
