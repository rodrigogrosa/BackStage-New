declare namespace _exports {
    export { ExtendedPackage, PackageMap };
}
declare function _exports(dir: string): PackageMap | undefined;
export = _exports;
/**
 * packageJson
 */
type ExtendedPackage = import("@manypkg/get-packages").Package & {
    packageJson: {
        exports?: Record<string, string>;
        files?: Array<string>;
        backstage?: {
            inline?: boolean;
            role?: string;
            pluginId?: string;
        };
    };
};
type PackageMap = {
    root: ExtendedPackage;
    list: ExtendedPackage[];
    map: Map<string, ExtendedPackage>;
    clearCache: () => void;
    byPath: (path: string) => ExtendedPackage | undefined;
};
