# Roseline Tsatsu — Professional Portfolio

Vite + React 19 + Tailwind v4 portfolio. Almost everything is in `src/App.tsx` (~3,800 lines). GSAP and `motion` are installed.

## Running it
- `npm run dev` → http://localhost:3000
- Node.js lives in `%LOCALAPPDATA%\Programs\nodejs` (user install, no admin). If `npm` isn't recognized in a terminal, restart VS Code or run `$env:Path += ";$env:LOCALAPPDATA\Programs\nodejs"`.
- This folder (`C:\Projects\Professional Portfolio`) is the working copy. An older copy exists in OneDrive; don't work there. OneDrive made the dev server extremely slow (files-on-demand).
- `vite.config.ts` ignores `*.mp4`, `*.mov`, `*.zip` and `reference/` in the file watcher. Without that, copying a video into the project crashed the dev server (EBUSY).

## Name: get this right
- Her name is **Roseline Tsatsu** (or **Rose Tsatsu**). Always first name first: ROSELINE, then TSATSU. Never surname first.
- Full name: **Roseline Dzidzeme Tsatsu**. Nav logo reads "ROSE / TSATSU".
- "Mystique" is her creative/entrepreneurial persona; Roseline Tsatsu is the scholar and developer.

## Where the redesign is heading
The goal is to make the site very sleek, very smooth and polished. Reference videos are in `src/videos/` (reference only, don't ship them; to see them, pull frames with ffmpeg):
- `story ref vid.mp4`: a scroll-driven cinematic story site. Full-bleed painterly images, one short serif line per screen, pinned scenes with transitions (zoom-in, fabric wipe, tear-reveal). This is the model for the **Story page** (`/about`). Use the technique only; don't copy that site's pear concept or artwork.
- `landon norris landing page.mp4`: a cursor-reveal hero (moving the mouse paints a second image over the portrait through a trailing mask), soft marbled background shapes, heavy name type top-left, one neon accent colour, and on scroll the portrait shrinks into a card while huge marquee text scrolls behind on a dark background. This is the model for the **home hero**.

Plan:
1. **Done:** site-wide smooth scrolling (Lenis, in `src/smoothScroll.ts`) and curtain page transitions (`PageTransition` in `src/App.tsx`). Don't put a transform or filter on the page wrapper: it breaks the pinned GSAP sections.
2. **Built:** home hero in `src/HeroReveal.tsx` + `src/revealCanvas.ts` (the cursor paints a second portrait and TSATSU over ROSELINE; scroll shrinks it to a card over two running lines). Uses cut-outs of two studio photos in `public/images/hero-*.webp`, aligned by eye position. The old hero is kept as `ClassicHero` in `src/App.tsx`.
3. **Built:** the Story page is one continuous drawn film she supplied (`src/videos/roseline-story.zip`), where each object becomes the next (waves → library card → paper plane → rose → hills → road …). Page order she asked for: film → "It started in Keta" (`src/KetaScene.tsx`) → timeline with a line down the middle, strictly chronological (`src/StoryTimeline.tsx`, edit `MOMENTS`) → dusk into a night by the sea with Mystique_Rossie and a small "Say hello" (`src/StoryEnding.tsx`). The skills list ("What I Work With") lives on the Work page, not here. Film and timeline both have a play button. The film's words are in `src/StoryFilm.tsx`, the drawing and timing in `src/filmScenes.js`. Keep all 20 scenes in order. Earlier versions are in `reference/story-curtain-version/` and `reference/story-before-curtains/`. Dates she confirmed: PERPway 2025, Lettered Petals late 2024 (roughly) and still active.
4. **Home below the hero:** she wants it dark and changed one section at a time, shown to her before moving on. Done so far: Ventures (`src/VenturesRail.tsx`); scrolling down must move it sideways. Socials (`src/SocialFan.tsx`), modelled on `src/videos/whats up socials.mp4`: she wants each card to look like the actual social page it opens, with its QR code, not photos of her (`src/SocialCards.tsx`). Her real handles: Instagram mystique_rossie, Snapchat r_tsatsu2020, TikTok mystique_040, X MystiqueRossie (link only, no card, so the fan keeps a middle). On phones and tablets it is still a fan, with bigger cards, that turns when swiped (`TurningFan`); a flat swipeable row was rejected as boring.
5. **Work page:** being redone one section at a time. Opening done (`src/WorkReel.tsx`): the fly-through kept, each project brings its own bright colour (`COLOURS`). **She does not want Work to be redundant:** all projects are in the fly-through, with a row of their names to press, and no second list; but the ventures section stays on Work exactly as it was (`VenturesAccordion`): removing it was rejected. Avoid repeats without stripping sections out. Pictures are stock photos except SayNest; swap in real screenshots when she sends them. Live at https://roselinetsatsu.vercel.app (Vercel deploys `main`); the link preview picture is `public/images/share.jpg`.
   **Saved bright design:** the bright, full-colour design (stacking full-screen venture panels, project index, big research number, pink closing). Not wanted on the home page, but she asked to keep it in mind to showcase work on another page. Everything needed is in `reference/bright-showcase-design/` (start with its README).
6. **Mystique:** the hero reveals TSATSU. Her nickname, in full **Mystique_Rossie**, closes the Story page, never straight after the film (`src/StoryEnding.tsx`). She disliked the earlier version there (red curtain, hot pink, giant letters): keep it calm and modest in size.

Company facts: Mrika AI Studio is now **Veelake** (Veelake Inc., https://veelake.ai); she is its Chief Business Officer. "Agent Mrika" is the title of her research and stays. PERPway lives at perpway.vercel.app; perpway.app redirects to ads, don't link it.

Rewrite in stages, without breaking existing pages she likes.
