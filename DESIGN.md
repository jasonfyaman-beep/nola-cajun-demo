# NOLA Cajun Kitchen concept site v2: design system

Built from the six sites in the reel (Supahero, 21st.dev, Originkit, Kawaii text effects, MotionSites, Fontshare).

## Idea
The blue table. NOLA shoots every menu photo from above on the same cobalt table, on blue-and-white plates and red checked paper.
The site is that table: their real plates, cut round, scattered around a giant headline (after Family Style on Supahero). You can drag and fling them.

## Color
| Token | Value | Role |
|---|---|---|
| --table | #2453c4 | The table: hero, build-a-boil |
| --paper | #fafaf7 | Menu and reading sections |
| --ink | #0f1c45 | Text on paper; the visit section |
| --red | #d7301c | Only where you can order |
| --gold | #f2b53a | The $5 sticker only |
| gingham | red/white check | The $5 Happy Bites special |

## Type
Fraunces (soft, wonky axes on, 800 to 900) for big words; Instrument Sans for everything you read. Self-hosted.
Fontshare's fonts can't be downloaded in this build setup, so these are the closest free fonts.

## Components
- Order button: red, chunky, presses down like a real button.
- Menu tabs: sliding pill indicator that follows scroll (21st.dev animated tabs).
- Dish cards open a sheet with the big photo and an order button.
- Build a boil: steppers per pound, live total (planning tool; ordering still happens on Toast).
- Motion: one opening (headline lines rise through a mask while plates are dealt onto the table), plates drift with the mouse, scrolling slides them off the table.

## Data
Menu, prices, hours and photos from NOLA's Shrewsbury Toast page (Dec 2026). Photos hotlinked through wsrv.nl.
Before this goes official: owner's OK on photos, then self-host them.
The previous dusk-to-neon version lives at /classic.html.
