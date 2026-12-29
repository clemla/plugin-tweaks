import { definePluginSettings } from "@api/Settings";
import { OptionType } from "@utils/types";
import definePlugin from "@utils/types";

import * as activityPriority from "./tweaks/activityPriority";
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
    },
    prioritizeCustomRPC: {
        type: OptionType.BOOLEAN,
        description: "Sort activities using the application ID order below",
        default: false,
        onChange: syncTweaks
    },
    activityOrder: {
        type: OptionType.STRING,
        description: "Application IDs in priority order, one ID per line. Activities not listed are kept afterwards in their original order.",
        default: "",
        multiline: true
    }
});

const tweaks: Tweak[] = [
    {
        isEnabled: () => settings.store.resetCustomRpcTimestamp,
        start: customRpcTimeReset.start,
        stop: customRpcTimeReset.stop
    },
    {
        isEnabled: () => settings.store.prioritizeCustomRPC,
        start: activityPriority.start,
        stop: activityPriority.stop
    }
];

export default definePlugin({
    name: "PluginTweaks",
    description: "A collection of independent, individually toggleable tweaks",
    tags: ["Utility", "Customization"],
    authors: [{ name: "clemla", id: 0n }],
    dependencies: ["CustomRPC"],
    settings,

    // Sort activities before LocalActivityStore publishes the presence update.
    // Keep this matcher identical to the one used by the upstream ActivityPriority plugin.
    patches: [
        {
            find: '="LocalActivityStore",',
            replacement: [
                {
                    match: /HANG_STATUS.+?(?=!i()(i,i)&&)(?<=(i).push.+?)/,
                    replace: "$&$1=$self.sortActivities($1);"
                }
            ]
        }
    ],

    sortActivities(activities: activityPriority.Activity[]) {
        return activityPriority.sortActivities(
            activities,
            settings.store.prioritizeCustomRPC,
            settings.store.activityOrder
        );
    },

    start() {
        syncTweaks();
    },

    stop() {
        for (const tweak of tweaks) {
            tweak.stop();
        }
    }
});
