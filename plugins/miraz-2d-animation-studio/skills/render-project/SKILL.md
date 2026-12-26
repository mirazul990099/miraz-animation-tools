---
name: render-project
description: Validate and render a Remotion/PixiJS animation project to a final video using Node.js and FFmpeg.
---

# Render Project

1. Inspect the project and package scripts before running commands.
2. Check dependencies and confirm the intended output path.
3. Run lint/typecheck/build scripts if present.
4. For Remotion, use the project's installed Remotion CLI and composition ID. Do not assume a composition name; inspect source.
5. Render a low-resolution/short preview first when practical.
6. Render the requested resolution and frame rate only after preview approval or explicit instruction.
7. If FFmpeg post-processing is needed, inspect input streams and preserve audio sync.
8. Verify exit code, output existence, duration, dimensions, frame rate and audio streams before reporting success.

Never delete or overwrite an existing render without confirmation. If FFmpeg is missing, provide installation guidance for the user's OS and stop the final mux step.
