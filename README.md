# MIRAZ Animation Tools — Claude Code Marketplace

This repository packages **MIRAZ 2D ANIMATION STUDIO** as a Claude Code plugin marketplace.

## Publish on GitHub

1. Create a **public** GitHub repository, for example `miraz-animation-tools`.
2. Upload/push the contents of this folder to the repository root (the `.claude-plugin` folder must be at the root).
3. Copy the GitHub repository address, in `OWNER/REPOSITORY` format.

## Install the marketplace in Claude Code

Replace `YOUR-GITHUB-USERNAME` with your GitHub username:

```bash
claude plugin marketplace add YOUR-GITHUB-USERNAME/miraz-animation-tools
claude plugin install miraz-2d-animation-studio@miraz-animation-tools
```

Or inside a Claude Code session:

```text
/plugin marketplace add YOUR-GITHUB-USERNAME/miraz-animation-tools
/plugin install miraz-2d-animation-studio@miraz-animation-tools
```

## Validate before publishing

From the repository root, run:

```bash
claude plugin validate .
```

If your installed Claude Code version does not recognize that validation command, use the plugin's local install workflow described in the plugin README.

## Update the plugin

After changing plugin files, commit and push the changes to GitHub. Increase the plugin version in both:

- `plugins/miraz-2d-animation-studio/.claude-plugin/plugin.json`
- `.claude-plugin/marketplace.json`

Then update/reinstall from the marketplace as needed.

## Important

This is a community-hosted marketplace repository, not an Anthropic-operated official marketplace. Anyone installing it should review the source and trust it before use.
