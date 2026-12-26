# Bright showcase design (saved for reuse)

Built for the home page on 26 Dec 2026, taken off it because Roseline wants home to stay dark.
She asked to keep it for showcasing work on another page.

- `HomeSections.tsx.txt`: `Statement`, `VenturesAndProjects`, `Research`, `Closing`
- `lightChrome.ts.txt`: turns the white menu dark over pale sections (`data-light` on `<html>`, styled in `src/index.css`)
- `*.webp`: site screenshots (copies are also in `public/images/`)

To use: copy both files into `src/` without `.txt`, then

    <Statement />
    <VenturesAndProjects ventures={...} projects={DATA.projects} />
    <Research title={DATA.research.title} conference={DATA.research.conference} score={DATA.research.score} />
    <Closing />

Each venture also needs `phone` and `background`:

| id | image | phone | background |
|---|---|---|---|
| veelake | /images/veelake.webp | /images/veelake-phone.webp | #f6e3c9 |
| fredoctor | /images/fredoctor.webp | /images/fredoctor-phone.webp | #a5efe3 |
| perpway | /images/perpway.webp | /images/perpway-phone.webp | #f2c53d |
| letteredpetals | (none, shows "Words bloom") | | #ff8fae |

The panels use `position: sticky`, so the root wrapper in `App.tsx` must be `overflow-x-clip`, not `overflow-hidden`.
