import { isPluginEnabled } from "@api/PluginManager";
import { selectedProfile, setRpc, TimestampMode } from "../../../plugins/customRPC";

const CHECK_INTERVAL = 15_000;
const MAX_TIMESTAMP_AGE = 24 * 60 * 60 * 1000;

let interval: ReturnType<typeof setInterval> | undefined;
let timestampStart: number | undefined;

function getLocalMidnight() {
    const midnight = new Date();
    midnight.setHours(0, 0, 0, 0);
    return midnight.getTime();
}

function checkTimestamp() {
    if (
        !isPluginEnabled("CustomRPC")
        || selectedProfile()?.timestampMode !== TimestampMode.TIME
    ) {
        timestampStart = undefined;
        return;
    }

    // TIME mode creates its timestamp from the current local midnight.
    // Keep that timestamp as the reference and check whether it has passed 24 hours.
    if (timestampStart === undefined) {
        timestampStart = getLocalMidnight();
    }

    if (Date.now() - timestampStart >= MAX_TIMESTAMP_AGE) {
        void setRpc();
        // setRpc() creates a new TIME timestamp from today's local midnight.
        timestampStart = getLocalMidnight();
    }
}

export function start() {
    if (interval === undefined) {
        timestampStart = undefined;
        checkTimestamp();
        interval = setInterval(checkTimestamp, CHECK_INTERVAL);
    }
}

export function stop() {
    if (interval !== undefined) {
        clearInterval(interval);
        interval = undefined;
    }

    timestampStart = undefined;
}
