type LockfileQueryEntry = {
    range: string;
    version: string;
    dataKey: string;
};
export declare class Lockfile {
    static load(path: string): Promise<Lockfile>;
    static parse(content: string): Lockfile;
    private readonly packages;
    private readonly data;
    private readonly legacy;
    private constructor();
    /** Get the entries for a single package in the lockfile */
    get(name: string): LockfileQueryEntry[] | undefined;
    /** Returns the name of all packages available in the lockfile */
    keys(): IterableIterator<string>;
    toString(): string;
}
export {};
