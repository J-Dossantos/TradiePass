# Tradie toolbox

A phone-first web app for Australian tradies: 30 metric calculators and a job book for hours, materials, notes and prices with GST.

## Run it

Open `index.html` in a browser. There is nothing to install or build, and it works offline once you have the file.

To host it on GitHub Pages: Settings > Pages > Deploy from a branch > `main` > `/ (root)`.

## Where jobs are saved

In the browser on that device. Clearing the browser's data deletes them. They do not sync between devices.

## Code

- `index.html`: the whole app. The calculators are in the first script block (`id="calcs"`) and use no page code, so they can be reused in a phone app.
- `test.js`: checks the maths. Run `node test.js`.

## Guide only

Check answers against current codes, standards and the maker's instructions. Cable size covers voltage drop only, not current rating.
