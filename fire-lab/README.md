# Project Fireground
A 3D firefighting game and training simulator by BloxSolutions. The game is one page. A small server hands it out and keeps the maps made in the Studio.

- `public/index.html` is the whole game. `source/` is what it is built from.
- `server.mjs` is the server. It needs Node 20 or later and no packages. Try it here: `STUDIO_PASSWORD=... STUDIO_DATA=./data node server.mjs`
- `STUDIO.md` explains the map editor and its settings.
- Railway runs this folder as its own service, separate from the main Blox Solutions site. Set the service's root directory to `/fire-lab`.
- The service follows the `fire-lab` branch, so updates here do not restart the main site.

For simulation and teaching only. Not a certification.
