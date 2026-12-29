# Plugin Tweaks

A collection of independent, individually toggleable tweaks for Equicord.

## Install

Clone this repository into Equicord's `src/userplugins/pluginTweaks` directory:

```bash
git clone https://github.com/clemla/plugin-tweaks.git src/userplugins/pluginTweaks
```

Then rebuild Equicord. Open **Settings → Plugins → Plugin Tweaks** to enable or disable each tweak independently.

## Structure

- `index.ts`: plugin entry point and per-tweak settings.
- `tweaks/`: one file per tweak. Each tweak exports `start()` and `stop()`.
- `types.ts`: shared tweak interface.

## Current tweaks

### CustomRPC — Reset daily timestamp

When CustomRPC's selected profile uses the **Time** timestamp mode, republishes the RPC at 00:01 local time so its elapsed timer starts again from midnight. It does nothing when CustomRPC is disabled or another timestamp mode is selected.

Toggle: **Reset CustomRPC timestamp daily**

### Activity Priority

Sorts activities by Discord application ID before the local activity list is published.

Toggle: **Prioritize CustomRPC**

The **Activity order** multiline setting is empty by default. Enter one Discord application ID per line, from highest to lowest priority. This keeps the plugin independent from any specific user's applications. Add, remove, or move IDs to change the order. Blank lines, duplicate IDs, and non-numeric values are ignored. Activities whose IDs are not listed are kept afterwards in their original relative order.

## Adding a tweak

1. Create a file in `tweaks/`.
2. Export a `start()` and `stop()` function.
3. Add a boolean setting in `index.ts`.
4. Register the tweak in the `tweaks` array.

Keep each tweak self-contained and clear any timers, listeners, or patches in `stop()`.
