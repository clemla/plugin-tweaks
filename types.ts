export interface Tweak {
    id: string;
    start(): void;
    stop(): void;
}
