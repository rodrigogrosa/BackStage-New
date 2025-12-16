import { Command } from 'commander';
export declare function registerCommands(program: Command): void;
type ActionFunc = (...args: any[]) => Promise<void>;
type ActionExports<TModule extends object> = {
    [KName in keyof TModule as TModule[KName] extends ActionFunc ? KName : never]: TModule[KName];
};
export declare function lazy<TModule extends object>(moduleLoader: () => Promise<TModule>, exportName: keyof ActionExports<TModule>): (...args: any[]) => Promise<never>;
export {};
