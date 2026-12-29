import { definePluginSettings } from "@api/Settings";
import { OptionType, Devs } from "@utils/types";
import definePlugin from "@utils/types";
import { Devs as PluginDevs } from "@utils/constants";

import * as customRpcTimeReset from "./tweaks/customRpcTimeReset";
import type { Tweak } from "./types";

function syncTweaks() {
    for (const tweak of tweaks) {
        if (tweak.isEnabled()) {
            tweak.start();
        } else {
            tweak.stop();
        }
    }
}

const settings = definePluginSettings({
    resetCustomRpcTimestamp: {
        type: OptionType.BOOLEAN,
        description: "Republish CustomRPC at 00:01 local time when its timestamp mode is Time",
        default: false,
        onChange: syncTweaks
    }
});

const tweaks: Tweak[] = [
    {
        isEnabled: () => settings.store.resetCustomRpcTimestamp,
        start: customRpcTimeReset.start,
        stop: customRpcTimeReset.stop
    }
];

export default definePlugin({
    name: "PluginTweaks",
    description: "A collection of independent, individually toggleable tweaks",
    tags: ["Utility", "Customization"],
    authors: [{ name: "clemla", id: 0n }],
    dependencies: ["CustomRPC"],
    settings,

    start() {
        syncTweaks();
    },

    stop() {
        for (const tweak of tweaks) {
            tweak.stop();
        }
    }
});
