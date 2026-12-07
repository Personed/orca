<img src="resources/build/icon.png" alt="Orca logo" align="right" width="72" />

# Orca

A desktop workspace for coding agents. Run your existing agent in chat or in a terminal, give parallel tasks separate Git worktrees, and review the changes before you ship them. Connect a phone or remote host when you need to keep working away from your desk.

This repository is a fork of [stablyai/orca](https://github.com/stablyai/orca). The downloads below are published by upstream.

[Install](#install) · [Features](#features) · [Build this fork](#developing) · [Upstream docs](https://orca.dev/docs)

<p>
<a href="https://github.com/stablyai/orca/releases"><img src="docs/assets/readme-downloads.svg" alt="Total downloads across all releases" /></a>
</p>

<p align="center">
  <sub><a href="docs/readme/README.zh-CN.md">中文</a> · <a href="docs/readme/README.ja.md">日本語</a> · <a href="docs/readme/README.ko.md">한국어</a> · <a href="docs/readme/README.es.md">Español</a> · <a href="docs/readme/README.fr.md">Français</a> · <a href="docs/readme/README.pt.md">Português</a> · <a href="docs/readme/README.tr.md">Türkçe</a> · <a href="docs/readme/README.ru.md">Русский</a> · <a href="docs/readme/README.uk.md">Українська</a></sub>
</p>

![Orca desktop with several agent workspaces and its mobile companion](docs/assets/readme-hero.jpg)

## Features

| Workflow                  | How Orca handles it                                                                                                                              |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Work with your agent      | Run a CLI agent in its own terminal or use [native chat](https://orca.dev/docs/agents/native-chat) where Orca integrates with your agent.        |
| Split up a project        | Use [orchestration](https://orca.dev/docs/cli/orchestration) and separate worktrees to keep parallel changes isolated.                           |
| Review changes            | Inspect diffs with the built-in review tools and use Git from the same workspace.                                                                |
| Work remotely             | Connect an SSH host or a [Remote Orca Server](https://orca.dev/docs/ways-to-run). Pair the mobile app to monitor and steer work from your phone. |
| Delegate from another app | [Orca Bots](https://orca.dev/docs/bots) can receive tasks from Slack, Linear, or GitHub and hand their work back for review.                     |

## Supported agents

Use your existing CLI, including Claude Code, Codex, OpenCode, and other terminal-based agents. Native chat features vary by agent. See the [agent documentation](https://orca.dev/docs/agents/native-chat) for integrations.

## Install

### Desktop

| Platform | Upstream download                                                                                                                                                                       |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| macOS    | [Apple Silicon](https://github.com/stablyai/orca/releases/latest/download/orca-macos-arm64.dmg) · [Intel](https://github.com/stablyai/orca/releases/latest/download/orca-macos-x64.dmg) |
| Windows  | [Installer](https://github.com/stablyai/orca/releases/latest/download/orca-windows-setup.exe)                                                                                           |
| Linux    | [AppImage](https://github.com/stablyai/orca/releases/latest/download/orca-linux.AppImage) · [Arch AUR](https://aur.archlinux.org/packages/stably-orca-bin)                              |

For macOS Homebrew, use the fully qualified cask:

```sh
brew install --cask stablyai/orca/orca
```

See [Orca downloads](https://orca.dev/download) and [upstream releases](https://github.com/stablyai/orca/releases) for other builds.

### Mobile

Install Orca from the [App Store](https://apps.apple.com/us/app/orca-ide/id6766130217) or [Google Play](https://play.google.com/store/apps/details?id=dev.orca.app) and pair it with your desktop app. See the [Android guide](https://orca.dev/docs/android-apk) for APK installation.

## Developing

Install Node 24, the pnpm version in [package.json](package.json), the Bun version in [config/.bun-version](config/.bun-version), and the native build dependencies for your operating system. See the [development environment](docs/development.md) before starting.

```sh
git clone https://github.com/Personed/orca.git
cd orca
pnpm install --frozen-lockfile
pnpm dev
```

Read the [contribution guide](.github/CONTRIBUTING.md) for local checks and upstream submissions.

## Community & Support

The upstream community uses [Discord](https://discord.gg/fzjDKHxv8Q) and [GitHub Issues](https://github.com/stablyai/orca/issues). See the [telemetry documentation](https://orca.dev/docs/telemetry) for privacy controls.

## Signed builds

Upstream Windows builds use signing from [SignPath.io](https://signpath.io) with a certificate from the [SignPath Foundation](https://signpath.org).

## License

Orca uses the [MIT License](LICENSE). See the [upstream contributors](https://github.com/stablyai/orca/graphs/contributors).
