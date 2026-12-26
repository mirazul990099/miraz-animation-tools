---
name: character-design
description: Design animation-ready 2D characters and preserve visual continuity across scenes.
---

# Character Design

For every character define:
- Stable character ID and display name
- Age range (only as needed for the fictional character), silhouette, body proportions
- Face, hair, eye and skin-tone design
- Outfit, footwear, accessories and signature props
- Front, side and three-quarter views; expression sheet; pose sheet
- Palette and line/shading rules
- Sprite/rig plan: layers, pivots, anchor points and named expressions

Keep a `continuity/characters.json` file. Reuse the same descriptions and reference assets in every scene. Do not silently change clothing, hairstyle, proportions or palette. If a character image-generation prompt is requested, include camera, pose, background/alpha requirement and negative constraints. Never claim an image was generated unless an image tool actually generated it.
