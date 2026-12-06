# P4 SVG illustrations (backup)

These are the hand-drawn SVG banners and explore scenes that P4 used before the
switch to AI illustrations (December 2026), rendered from the code as it was then.
The drawing code is still in `js/content/unit*.js`:

- Banner SVGs stay as each topic's `art()` and are used again if you delete its `img`.
- Explore scenes with maths in them (numbers, menus, diagrams) still show beside
  the story as `explore.art`.
- Purely decorative explore scenes were renamed `explore.svgArt` so they no longer
  show. Rename back to `art` (and delete `explore.img`) to restore one.
- The old P4 hero is `A.heroScene()` in `js/art.js` (also used by the all-levels page).
