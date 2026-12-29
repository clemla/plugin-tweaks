export interface Tweak {
    isEnabled(): boolean;
    start(): void;
    stop(): void;
}
