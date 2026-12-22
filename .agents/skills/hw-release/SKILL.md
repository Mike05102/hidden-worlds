---
name: hw-release
description: Build, test, publish and verify a HIDDEN WORLDS GitHub and Cloudflare Pages release, including batch media and mobile regressions.
---
# Efficient release
- Start from current main; check for concurrent changes and the actual base tree. Use only the authorized branch and keep unrelated files untouched. Prefer a single cohesive commit per change set.
- Run npm run build and npm test. Use existing tools/mobile-check.py and relevant targeted tests for touch or video changes when browser support is available. Don't introduce dependency installation just to repeat a test that already covers the change.
- Check current sitemap, link integrity and media references; preserve canonical URLs, translations, and official affiliate links unless deliberately changing them. Sync the sitemap mirror only when necessary.
- Publish through the existing GitHub/Cloudflare flow, respecting the branch head and approvals. Avoid pushing a partially rendered asset set.
- After the build, run python tools/verify-live.py --path /hobbies/example/ --path /assets/example.webp for the affected paths. Default paths include both homepages, sitemap and robots. The script checks exact bytes and retries only stale/missing files. In addition, verify the real user interaction when it was changed.
- A successful publish is verified public output, not merely Git commit or successful CI. Report an actual count and blockers; don't claim untested mobile browser behavior.
