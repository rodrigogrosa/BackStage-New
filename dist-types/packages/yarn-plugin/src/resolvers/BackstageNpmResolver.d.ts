import { Descriptor, Locator, Package, Resolver, ResolveOptions } from '@yarnpkg/core';
export declare class BackstageNpmResolver implements Resolver {
    static protocol: string;
    /**
     * Target only descriptors using the `backstage:` protocol
     */
    supportsDescriptor: (descriptor: Descriptor) => boolean;
    /**
     * We treat any `backstage:` descriptor as if it's targeting the npm package
     * version from the manifest for the current version of Backstage, by pulling
     * in the `NpmSemverResolver` and deferring to its `getCandidates` method.
     *
     * The version itself comes from the `npm` parameter on the incoming
     * descriptor, which is set by the `reduceDependency` hook.
     */
    getCandidates(descriptor: Descriptor, dependencies: Record<string, Package>, opts: ResolveOptions): Promise<Locator[]>;
    /**
     * We insert the `npm:^<version>` descriptor as an additional dependency to
     * ensure that dependencies remain locked when adding and removing the plugin
     * from repositories. This is relevant for example when building packed
     * production-like workspaces for testing using `backstage-cli
     * build-workspace`.
     */
    getResolutionDependencies(descriptor: Descriptor): Record<string, Descriptor>;
    /**
     * This method is called when deduplicating locators. We first convert any
     * `backstage:` locators into the corresponding `npm:` locator, and then defer
     * to the implementation from `NpmSemverResolver`.
     */
    getSatisfying(descriptor: Descriptor, dependencies: Record<string, Package>, locators: Array<Locator>, opts: ResolveOptions): Promise<{
        locators: Locator[];
        sorted: boolean;
    }>;
    /**
     * Stub - no descriptor binding is needed in this resolver (note though that
     * it does rely on the binding performed in the `reduceDependency` hook).
     */
    bindDescriptor: (descriptor: Descriptor) => Descriptor;
    /**
     * This plugin does not need to support any locators itself, since the
     * `getCandidates` method will always convert `backstage:` versions into
     * `npm:` versions which are resolved using the `NpmSemverResolver`.
     */
    supportsLocator: () => boolean;
    /**
     * This method should never be called, since all emitted locators use the
     * `npm:` protocol.
     */
    shouldPersistResolution: () => never;
    /**
     * This method should never be called, since all emitted locators use the
     * `npm:` protocol.
     */
    resolve: () => Promise<never>;
}
