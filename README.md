<div align="center">

# 🧩 Plugin Tweaks

**Small tweaks. Better Discord.**

A collection of independent, individually toggleable [Equicord](https://equicord.org/) tweaks by [clem.la](https://github.com/clemla).

[![Tweaks](https://img.shields.io/badge/tweaks-2-8A2BE2?style=for-the-badge)](https://github.com/clemla/plugin-tweaks)
[![License](https://img.shields.io/github/license/clemla/plugin-tweaks?style=for-the-badge)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/clemla/plugin-tweaks?style=for-the-badge&logo=github)](https://github.com/clemla/plugin-tweaks/stargazers)

[**Browse tweaks**](#-available-tweaks) · [**Install**](#-get-started) · [**Report an issue**](https://github.com/clemla/plugin-tweaks/issues)

</div>

---

## ✨ Available tweaks

### ⏱️ CustomRPC — Reset daily timestamp

Automatically republishes your CustomRPC at 00:01 local time when the selected profile uses the **Time** timestamp mode. This resets the elapsed timer from midnight each day.

- Only runs while CustomRPC is enabled.
- Does nothing when another timestamp mode is selected.

**Setting:** `Reset CustomRPC timestamp daily`

---

### 📊 Activity Priority

Controls the order in which Discord activities are published by sorting them according to their Discord application IDs.

- Set a custom priority order in the plugin settings.
- Activities not listed are kept afterwards in their original relative order.
- Blank lines, duplicate IDs, and non-numeric values are ignored.

**Setting:** `Prioritize CustomRPC`

**Activity order:** Enter one Discord application ID per line, from highest to lowest priority. The list is empty by default, so you can configure your own IDs without relying on any preset applications.

---

## 🚀 Get started

These tweaks are loaded as an Equicord userplugin.

### 1. Install Equicord

Install and set up [Equicord](https://equicord.org/) if you haven't already.

### 2. Clone this repository

From the root of your Equicord source directory, run:

```bash
git clone https://github.com/clemla/plugin-tweaks.git src/userplugins/pluginTweaks
```



### ⭐ Keep it installed and up to date with Equicord Updater

You can use [**Equicord Updater**](https://github.com/clemla/equicord-updater) to install this plugin automatically alongside Equicord and keep it updated whenever you update your client.

1. Clone and set up [Equicord Updater](https://github.com/clemla/equicord-updater) by following its README.
2. Open the updater's `config.json`.
3. Add this repository URL to the `plugins` array:

```json
{
  "repository": "https://github.com/Equicord/Equicord",
  "plugins": [
    "https://github.com/clemla/plugin-tweaks"
  ]
}
```

The updater will pull this plugin together with Equicord, then build and inject the updated client. This is the easiest way to keep the tweaks installed and current without manually cloning or updating the plugin.

### 3. Rebuild Equicord

Build or restart Equicord using your usual development workflow.

### 4. Configure the tweaks

Open **Settings → Plugins → Plugin Tweaks** and enable or disable each tweak independently. Configure the Activity order setting there as needed.

---

## 📁 Repository

```
plugin-tweaks/
├── tweaks/
│   ├── customRPC.ts
│   └── activityPriority.ts
├── index.ts
├── types.ts
├── LICENSE
└── README.md
```

- `index.ts`: plugin entry point and per-tweak settings.
- `tweaks/`: individual tweak implementations. Each tweak exports `start()` and `stop()`.
- `types.ts`: shared tweak interface.

---

## ➕ Adding a tweak

1. Create a file in `tweaks/`.
2. Export `start()` and `stop()` functions.
3. Add a boolean setting in `index.ts`.
4. Register the tweak in the `tweaks` array.

Keep each tweak self-contained and clean up timers, listeners, and patches in `stop()`.

---

## 🤝 Credits

- **Creation and maintenance:** [clem.la](https://github.com/clemla).
- **Platform:** [Equicord](https://equicord.org/).

## 💬 Feedback

Found a bug or have an idea? [Open an issue](https://github.com/clemla/plugin-tweaks/issues).

---

<div align="center">

Made with ☕ by [clem.la](https://github.com/clemla) (+AI)

</div>
