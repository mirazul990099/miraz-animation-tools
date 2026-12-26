# MIRAZ 2D ANIMATION STUDIO

A Claude Code plugin for building code-driven 2D animation projects with a hybrid pipeline:

- **PixiJS** for real-time 2D scenes, sprites, layers and effects.
- **GSAP** for timeline-based motion and camera-style movement.
- **Remotion** for React-based video composition and deterministic rendering.
- **FFmpeg** for audio mixing, encoding, resizing and final MP4 delivery.

This plugin provides workflows and starter project templates. It does not magically generate image/audio assets or provide paid AI APIs. Claude can create code and prompts; you supply assets or connect the image/audio services you choose.

## Install

### Local plugin (recommended for testing)
From the folder containing this plugin, run:

```bash
claude --plugin-dir ./MIRAZ-2D-ANIMATION-STUDIO
```

If you extracted it elsewhere, replace the path with the actual folder path.

### Add to a marketplace
Publish this folder in a Git repository with the `.claude-plugin/plugin.json` manifest, then add that repository as a Claude Code plugin marketplace and install `miraz-2d-animation-studio` using Claude Code's plugin commands/UI. Marketplace setup is separate from this plugin package.

## Start a project

In Claude Code, try:

- `/miraz-2d-animation-studio:story-to-animation A mysterious boy sees his shadow move independently`
- `/miraz-2d-animation-studio:build-scene Create a rainy Bengali village lane at night`
- `/miraz-2d-animation-studio:render-project Render the current project to MP4`

The exact slash-command namespace is derived from the plugin name.

## Requirements

- Claude Code with plugin support
- Node.js 20+ recommended
- FFmpeg installed and available on PATH for final audio/video processing
- For Remotion rendering, install a compatible browser/runtime as documented by Remotion

## Safety and quality rules

- Never overwrite user assets or project files without checking first.
- Keep generated source, assets, audio and renders in separate folders.
- Do not claim an export succeeded until the render process exits successfully and the output file exists.
- 4K export depends on available memory, browser/GPU acceleration and source asset resolution; upscaling does not create missing detail.
- Use licensed, user-provided or original assets and audio.

## Install from the MIRAZ GitHub marketplace

After the marketplace repository is published to GitHub, run:

```bash
claude plugin marketplace add YOUR-GITHUB-USERNAME/miraz-animation-tools
claude plugin install miraz-2d-animation-studio@miraz-animation-tools
```
