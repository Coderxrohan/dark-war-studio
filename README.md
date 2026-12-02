# Dark War Studio

Version 1.0.0 | 541 • PRIMΣ

An unofficial, single-skill plugin for creating Dark War Survival visual guides. It contains no MCP servers, API keys, scripts or external integrations. It uses the host's available image generation and research tools; these capabilities are not installed by the plugin itself.

## Contents

- `.codex-plugin/plugin.json` — OpenAI-supported Codex compatibility manifest.
- `assets/logo.jpg` — listing logo, 1254 × 1254.
- `assets/composer-icon.jpg` — composer icon using the same DW cube artwork, 1254 × 1254.
- `skills/dark-war-studio/SKILL.md` — workflow, design rules and quality checks.
- `skills/dark-war-studio/references/` — four PNG examples and a reference style guide.

[Logo on GitHub](https://github.com/Coderxrohan/dark-war-studio/blob/main/assets/logo.png)

## Use

If your ChatGPT workspace offers plugin ZIP upload and you have permission, upload the original ZIP in Admin console → Plugins → Add → Upload plugin. Review and install it through the supported interface. If you only have a personal account or lack the upload option, the ZIP does not bypass those limits. Check Plugin Creator or use a ChatGPT Project with the skill and reference images as an alternative.

For GitHub, extract the ZIP and copy the contents of the `dark-war-studio` directory to your repository root, including the hidden `.codex-plugin` directory. GitHub hosting alone does not install the plugin. For local desktop installation, configure a marketplace entry pointing to the plugin folder as described in the packaging documentation. A marketplace catalog is not included in this direct plugin upload archive.

Once available in your client, select Dark War Studio and attach a current game screenshot, then request a visual guide. Check output facts, icons, readability and the watermark before sharing. Mobile use requires the installed plugin and host image tools to be available there.

## Technical references

- https://developers.openai.com/plugins/build/plugins
- https://developers.openai.com/plugins/deploy/submission
- https://help.openai.com/en/articles/20001256-plugins-in-chatgpt

This package has been checked for ZIP integrity, JSON parsing, skill frontmatter and required asset paths. It has not been installed, submitted, or tested in a live plugin host. The included artwork is for community guide creation; verify rights before public distribution.
