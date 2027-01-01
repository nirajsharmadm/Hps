# Hind Public School — client preview

Next.js static export, React, TypeScript, Tailwind, Motion and GSAP. Public website and separate /admin/ demo. All photos are AI-generated illustrations; proposed branding, dates and academic themes require school approval. No claims of affiliation, results or actual facilities.

## Run
`npm ci`, `npm run dev`. For the GitHub Pages build: `NEXT_PUBLIC_BASE_PATH=/Hps npm run build`. Run browser tests using `npx playwright install chromium` and `npm test` after that build (or set CHROMIUM_PATH to an installed Chromium).

## GitHub Pages
In Settings → Pages choose GitHub Actions as source, then run the Build, test and deploy preview workflow. Public preview path /Hps/; management demo /Hps/admin/.

## Data and production readiness
Demo uses browser localStorage only, with no real authentication, database, uploads or network submissions. Use fictional names; notices and homepage edits are visible only in the same browser. Production requires school-approved content, licensed/approved images, real admission contacts, authentication and authorization, storage/database, privacy safeguards and a live enquiry delivery system. The class options are sample only.

## Editorial homepage media and fonts
The hero uses a 1672×941 original AI-generated editorial campus landscape, not footage of the actual school. Lanczos-resampled 3840×2160 and 7680×4320 WebP variants are served responsively on desktop and large/high-density displays; they are upscales, not native 8K capture. Mobile retains the lighter original image. A compositor-friendly CSS camera zoom eases between its endpoints over 7 seconds in each direction with a 12% zoom, avoiding video loop and decode judder. The bottom pause button has been removed; the animation is disabled for users who request reduced motion. The design uses the light sky for readable copy instead of a strong white overlay. The supplied DesignerStephen art-video URL was not embedded because asset-specific permission could not be verified. Replace the local hero landscape WebP variants with approved school imagery before production. The self-hosted Latin font subsets are Instrument Serif and Inter, distributed under their accompanying SIL Open Font License texts; Hindi uses the device's script-capable fallback. No external media or font requests are needed for the hero.
