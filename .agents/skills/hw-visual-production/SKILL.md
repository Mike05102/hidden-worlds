---
name: hw-visual-production
description: Produce or revise HIDDEN WORLDS wallpaper, character art, imagery, immersive exhibit interactions and short films while preserving the visual direction and mobile quality.
---
# Visual production
Read DESIGN.md and the relevant quality decisions. Inspect the current published result and actual reference artwork before making variants.

1. Choose an effect that communicates the hobby or the shared heroic world. Work in a coherent batch; preserve the current approved parts of the brand. Avoid generic decoration and low-quality animation.
2. If using generated images, use an available authorized free source, original characters and lawful reference material. No new accounts, subscriptions or attempts to bypass limits. Review faces, anatomy, composition, duplicate imagery, mobile framing and legibility before reuse.
3. For a new desktop/mobile wallpaper family use tools/pack-wallpapers.py with an explicit manifest. It creates the WebP variants, mobile asset, SHA-256 and packed media JSON in one pass. Inspect its generated contact sheets; these are QA artifacts, never the actual site background. Update src/world-backgrounds.mjs and the home social image if appropriate. Use a new asset ID to avoid stale caches. Keep the genuine fixed picture, not browser-specific background-attachment behavior.
4. For a video recut, retain lawful source attribution; validate actual duration, decoded output and continuous playback. Keep mid-film choices out of the player.
5. Run the existing targeted browser test and build/test. Use the release skill to verify publication.

The manifest uses an array of entries with id, file (local original, minimum 2200×1200), and center (0–1 horizontal focal position). Run python tools/pack-wallpapers.py manifest.json src/media-release-YYYYMMDDx.json --preview-dir /tmp/wallpaper-qa. The id is the suffix after pop-backdrop-. Use one distinct id per artwork.
