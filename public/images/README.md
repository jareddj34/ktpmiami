# Site images

Everything in this folder is publicly served at `/images/...`.

| Folder | What goes here |
| --- | --- |
| `headshots/<class>/` | Member headshots, one folder per pledge class. Referenced from `src/data/members.ts`. |
| `GroupShots/` | Whole-chapter and class photos (the homepage hero uses `EpsilonClassHero` and `EtaClassHero`). |
| `ProfessionalPics/` | Professional events, hackathons, business attire, the flag photo. |
| `Brotherhood/` | Social events, formals, hangouts. |
| `JerPics/` | Older photos from the previous site. Kept, but not used on the site. |
| `Icons_and_Logos/` | KΘΠ wordmark, UM logos, old rush icons. `companies/` holds the "Where we work" logos (trimmed copies; listed in `src/data/companies.ts`). |

To use a new photo on the site, add it to `communityPhotos` in `src/data/site.ts`.
Filenames are case-sensitive on the live server (`.JPG` ≠ `.jpg`).
