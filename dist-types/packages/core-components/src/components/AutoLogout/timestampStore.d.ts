export interface TimestampStore {
    save(date: Date): void;
    delete(): void;
    get(): Date | null;
}
export declare class DefaultTimestampStore implements TimestampStore {
    private readonly key;
    constructor(key: string);
    save(date: Date): void;
    delete(): void;
    get(): Date | null;
}
