import { isPluginEnabled } from "@api/PluginManager";
import { selectedProfile, setRpc, TimestampMode } from "../../../plugins/customRPC";

let timeout: ReturnType<typeof setTimeout> | undefined;

function clearScheduledReset() {
    if (timeout !== undefined) {
        clearTimeout(timeout);
        timeout = undefined;
    }
}

function scheduleNextReset() {
    clearScheduledReset();

    const now = new Date();
    const nextReset = new Date(now);
    nextReset.setDate(nextReset.getDate() + 1);
    nextReset.setHours(0, 1, 0, 0);

    timeout = setTimeout(() => {
        timeout = undefined;

        if (
            isPluginEnabled("CustomRPC")
            && selectedProfile()?.timestampMode === TimestampMode.TIME
        ) {
            // CustomRPC calculates the TIME timestamp from the current local midnight.
            // Republish one minute after midnight to restart the elapsed timer.
            void setRpc();
        }

        scheduleNextReset();
    }, Math.max(1, nextReset.getTime() - now.getTime()));
}

export function start() {
    if (timeout === undefined) {
        scheduleNextReset();
    }
}

export function stop() {
    clearScheduledReset();
}
