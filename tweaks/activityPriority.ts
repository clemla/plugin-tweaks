export interface Activity {
    application_id?: string | number;
}

let enabled = false;

export function parseActivityOrder(value: string): string[] {
    const seen = new Set<string>();

    return String(value ?? "")
        .split(/\r?\n/)
        .map(id => id.trim())
        .filter(id => {
            if (!/^\d+$/.test(id) || seen.has(id)) return false;
            seen.add(id);
            return true;
        });
}

export function sortActivities<T extends Activity>(
    activities: T[],
    isEnabled = enabled,
    orderText = ""
): T[] {
    if (!isEnabled || !Array.isArray(activities) || activities.length < 2) {
        return activities;
    }

    const order = parseActivityOrder(orderText);
    if (!order.length) return activities;

    const ranks = new Map<string, number>(order.map((id, index): [string, number] => [id, index]));

    // Stable sort: listed application IDs follow the configured order.
    // Unlisted activities remain afterwards in their original relative order.
    return activities
        .map((activity, index) => ({
            activity,
            index,
            rank: ranks.get(String(activity?.application_id ?? "")) ?? order.length
        }))
        .sort((a, b) => a.rank - b.rank || a.index - b.index)
        .map(({ activity }) => activity);
}

export function start() {
    enabled = true;
}

export function stop() {
    enabled = false;
}
