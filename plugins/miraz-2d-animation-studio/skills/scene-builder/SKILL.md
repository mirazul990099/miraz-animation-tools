---
name: scene-builder
description: Build layered 2D environments and animated scenes with PixiJS, GSAP and Remotion.
---

# Scene Builder

## Scene structure
Use separate layers for:
1. Background / sky
2. Distant environment
3. Midground
4. Foreground
5. Characters
6. Particles / atmosphere
7. Titles / subtitles / UI

Keep scene data separate from rendering code. Use stable IDs for assets and shots. Prefer reusable components and data-driven timelines.

## PixiJS + GSAP
- Use PixiJS containers for layers and sprites.
- Use GSAP timelines for position, scale, rotation, alpha and filters.
- Animate camera-like movement by moving a world container and keeping the viewport fixed.
- Use parallax at different layer speeds.
- Clean up timelines, event listeners and ticker callbacks when scenes unmount.
- Avoid huge textures; document expected dimensions and compression.

## Remotion
- Build each shot as a React component.
- Use frame-based calculations and Remotion sequencing for deterministic timing.
- Keep narration, music and effects on separate tracks.
- Ensure text stays inside title-safe margins.
- Use exact frame counts; avoid wall-clock timers and nondeterministic animation.

## Hybrid handoff
Use PixiJS/GSAP for a scene that benefits from sprite animation; embed or render it as a controlled visual segment, then assemble shots, titles and audio in Remotion. Use FFmpeg for final muxing/encoding when appropriate.
