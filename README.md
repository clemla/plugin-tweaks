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

Prioritizes activities by their Discord application ID before the local activity list is published:

1. **CustomRPC** — `1134177189449973841`
2. **FeatherPlay** — `1587477689613422657`
3. All other activities, preserving their original relative order.

Toggle: **Prioritize CustomRPC and FeatherPlay**

This changes the activity array at the LocalActivityStore construction point, before Discord's self-presence store publishes it. Discord may still apply its own ordering after receiving the presence.

## Adding a tweak

1. Create a file in `tweaks/`.
2. Export a `start()` and `stop()` function.
3. Add a boolean setting in `index.ts`.
4. Register the tweak in the `tweaks` array.

Keep each tweak self-contained and clear any timers, listeners, or patches in `stop()`.
