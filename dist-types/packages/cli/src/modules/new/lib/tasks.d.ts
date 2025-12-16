export declare class Task {
    static log(name?: string): void;
    static error(message?: string): void;
    static section(name: string): void;
    static exit(code?: number): void;
    static forItem<T = void>(task: string, item: string, taskFunc: () => Promise<T>): Promise<T>;
}
