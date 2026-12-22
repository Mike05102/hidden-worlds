# HIDDEN WORLDS — repository guide

This repository publishes a bilingual, static hobby-discovery site. Work only within this project. Keep the existing Cloudflare Pages deployment and free-tier operation; do not add paid services, secret keys, unnecessary dependencies, or unrelated hosting changes.

## Start here
- Read DESIGN.md before changing visuals, backgrounds, animations or video.
- Use .agents/skills/hw-visual-production/SKILL.md for image/experience changes.
- Use .agents/skills/hw-search-growth/SKILL.md for search discovery, guides and monetization.
- Use .agents/skills/hw-release/SKILL.md for verification and release. Read docs/quality-decisions.md for lessons that prevent known regressions.
- Inspect the current branch, route inventory and existing component before designing replacements. Prefer a cohesive batch of changes and established components over repetitive one-page releases. Do not remove working experiences or links inadvertently.

Build with Node 20+ using npm run build; run npm test. Sync the repository sitemap only when the public URL inventory or sitemap content actually changes. When deploying, verify the actual production output rather than reporting a successful build as a publication. Do not store credentials, private screenshots, internal chat history, or unlicensed reference images in this public repository.
