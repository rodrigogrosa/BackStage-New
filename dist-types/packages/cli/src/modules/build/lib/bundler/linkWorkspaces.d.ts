import { rspack } from '@rspack/core';
/**
 * This returns of collection of plugins that links a separate workspace into
 * the target one. Any packages that are present in the linked workspaces will
 * always be used in place of the ones in the target workspace, with the exception
 * of react and react-dom which are always resolved from the target workspace.
 */
export declare function createWorkspaceLinkingPlugins(bundler: typeof rspack, workspace: string): Promise<{
    name: string;
    _args: [resourceRegExp: RegExp, newResource: string | ((data: import("@rspack/core").ResolveData) => void)];
    affectedHooks: keyof import("@rspack/core").CompilerHooks | undefined;
    raw(compiler: import("@rspack/core").Compiler): import("@rspack/binding").BuiltinPlugin;
    apply(compiler: import("@rspack/core").Compiler): void;
}[]>;
