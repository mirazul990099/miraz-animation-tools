---
name: story-to-animation
description: Turn a story or idea into a production-ready 2D animation plan, shot list, asset list and implementation tasks.
---

# Story to Animation

When the user gives a story or concept:

1. Identify audience, language, duration, aspect ratio and visual style. Ask only for essential missing details; otherwise choose sensible defaults and state them.
2. Break the story into scenes and shots. Each shot must include duration, location, characters, action, camera framing/movement, lighting, mood, dialogue/narration and sound cues.
3. Create a continuity bible: character appearance, clothing, proportions, palette, props, locations and rules that must remain consistent.
4. Create an asset manifest with stable IDs and filenames. Separate character sprites, backgrounds, props, overlays, audio and fonts.
5. Choose the implementation:
   - PixiJS + GSAP for sprite-heavy interactive scenes and precise motion.
   - Remotion for typography, compositing, narration-led scenes and final video timelines.
   - Hybrid when both are useful; avoid duplicating the same animation in two engines.
6. Generate project code only after presenting a concise plan or when the user explicitly asks to build immediately.
7. Include fallback placeholders when art/audio assets are not yet available. Never pretend placeholders are final assets.

Default cinematic story format: 1920x1080, 24 fps, unless the user asks for vertical or another frame rate.
