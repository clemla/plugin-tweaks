export interface Activity {
    application_id?: string | number;
}

const CUSTOM_RPC_APP_ID = "1134177189449973841";
const FEATHER_PLAY_APP_ID = "1587477689613422657";

let enabled = false;

export function sortActivities<T extends Activity>(activities: T[], isEnabled = enabled): T[] {
    if (!isEnabled || !Array.isArray(activities) || activities.length < 2) {
        return activities;
    }

    const priority = (activity: T) => {
        const id = String(activity?.application_id ?? "");

        if (id === CUSTOM_RPC_APP_ID) return 0;
        if (id === FEATHER_PLAY_APP_ID) return 1;
        return 2;
    };

    // Stable ordering: activities outside the two configured app IDs keep their relative order.
    return activities
        .map((activity, index) => ({ activity, index, rank: priority(activity) }))
        .sort((a, b) => a.rank - b.rank || a.index - b.index)
        .map(({ activity }) => activity);
}

export function start() {
    enabled = true;
}

export function stop() {
    enabled = false;
}
