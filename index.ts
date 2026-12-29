import { definePluginSettings } from "@api/Settings";
import { OptionType } from "@utils/types";
import definePlugin from "@utils/types";
import { Devs } from "@utils/constants";

import * as customRpcTimeReset from "./tweaks/customRpcTimeReset";
import type { Tweak } from "./types";

const tweaks: Tweak[] = [
    {
        id: "resetCustomRpcTimestamp",
        start: customRpcTimeReset.start,
        stop: customRpcTimeReset.stop
    }
];

function syncTweaks() {
    for (const tweak of tweaks) {
        if (settings.store[tweak.id]) {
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

export default definePlugin({
    name: "PluginTweaks",
    description: "A collection of independent, individually toggleable tweaks",
    tags: ["Utility", "Customization"],
    authors: [Devs.clem],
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
