# Esra Çınar Portfolio

## Workflow

- The project owner makes final decisions. A separate ChatGPT project manager defines and reviews individual tasks. Read this file and `PROGRESS.md` before starting each future task.
- Implement only the authorized task and stop at its boundary. Preserve working features. Avoid unnecessary refactoring, dependencies and tool calls. Keep code maintainable and documentation proportionate.
- Update `PROGRESS.md` after each completed implementation task. Report uncertainties, blockers and unfinished work. Describe untested behavior as unverified.

## Architecture

- Build a static Astro site with strict TypeScript, Tailwind CSS 4 through `@tailwindcss/vite`, custom CSS and design tokens. Use Astro Content Collections, Markdown project content and lightweight native browser interactions.
- Use npm with `package-lock.json`, pin Node.js in `.nvmrc`, and use Git, GitHub, GitHub Pages, GitHub Actions and Google Search Console.
- Preliminary approved versions pending installation and build verification are Node.js 26.14.0, npm 11.21.3, Astro 7.4.14, Tailwind CSS 4.3.5, `@tailwindcss/vite` 4.3.5, TypeScript 6.0.3, `@astrojs/check` 0.9.12 and `@astrojs/sitemap` 3.7.7.
- Defer React and MDX until a concrete requirement justifies them. Obtain explicit owner approval before adding a backend, database, authentication, Docker or a server-side runtime.

## Design and localization

- Use an original, professional, minimalist editorial design with balanced whitespace, strong typography, accessible controls, authentic visuals and verified technical information. Avoid premade portfolio templates and generic AI-generated aesthetics, including excessive gradients, glow, neon, glassmorphism, repetitive cards, oversized corner radii and unnecessary animations.
- Support light and dark themes and mobile, tablet and desktop layouts. Obtain owner approval of the homepage prototype before implementing all pages.
- Use English by default and serve Turkish under `/tr/`. Prefer localized routes with a central route map. Switch languages by linking to the equivalent page. Avoid forced language redirects.
- Localize navigation, project content, metadata, accessibility labels and image descriptions. Make both Turkish and English CV PDFs independently downloadable in either language.

## Content integrity

- Use verified source documents and real project outputs. Preserve originals, request source files only when the active task requires them, and report missing or conflicting information.
- Distinguish completed from ongoing work, individual contributions from team achievements, and hackathon applications from actual participation or awards.
- Never invent personal details, dates, certifications, achievements, metrics, outcomes, testimonials or project screenshots. Release only authentic project imagery and verified content.

## Privacy and security

- Keep `private_sources/` local. Keep raw private documents out of `public/` and all deployment directories. Publish only explicitly approved and sanitized CV PDFs and images after checking their contents and metadata.
- Never publish personal phone numbers, residential addresses, credentials, unnecessary personal details, confidential company information, private datasets or teammates' personal information. Never commit API keys, tokens, passwords or environment secrets.
- Limit inspection to the project and authorized sources. Keep unrelated projects and private system configuration outside the scope of inspection.
- Obtain explicit user approval before pushing to GitHub, creating a public repository or deploying. Audit staged files and Git history for private material before public deployment. Ignore rules apply to untracked files. Previously tracked files and Git history require separate checks.

## Cost and release

- Total additional budget is 0 TL. Use free hosting, domains, APIs, fonts, themes, imagery and SEO services. Avoid services requiring payment details and verify free-tier suitability before adoption.
- Require a passing production build and run relevant type checks and tests before release. Report failures and distinguish measured results from targets. Aim for Lighthouse scores of 95+.
- Verify responsive layouts, accessibility, bilingual links, theme behavior, CV downloads, SEO metadata, canonical URLs, hreflang, sitemap and public asset paths. Keep placeholder project images and fabricated content out of releases.

## Task reports

Write each task report in Turkish and include these items in order.

1. Completed work
2. Created files
3. Modified files
4. Executed commands
5. Test and build results
6. Open issues
7. Required user actions
8. Local verification instructions
9. Suggested commit message
10. Task status
