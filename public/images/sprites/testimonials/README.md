# Testimonial sprites ("Why we love KTP")

Drop each member's pixel-art character here with exactly this filename:

| Member | File |
|---|---|
| Olaedo Umeh | `olaedo_umeh.png` |
| Paloma Alonso | `paloma_alonso.png` |
| Thomas Sydnor | `thomas_sydnor.png` |
| Maggie Pan | `maggie_pan.png` |
| Orel Stein | `orel_stein.png` |
| Billy (Isabella Song) | `billy.png` |
| Ella Hartsell | `ella_hartsell.png` |

- Transparent PNG, full body, same canvas size for everyone: 16×26 px (the default box).
  Feet on the bottom row, character facing right, same horizontal placement for everyone.
  If your canvas is a different shape, set `spriteSize` in `src/data/whyWeLoveKtp.ts`.
- Draw at 1× pixel size. The site scales it up with crisp edges (`image-rendering: pixelated`).
- Until a file exists, the site shows a checkerboard "sprite pending" placeholder. No code change is
  needed once a file is added (restart the dev server / rebuild if it does not appear).
- Animated sprite sheet: put the frames side by side in one PNG and set `frames` (and optionally `fps`)
  for that member in the data file.
