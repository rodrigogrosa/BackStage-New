import { BackstagePackageJson, PackageRole } from '@backstage/cli-node';
/**
 * @public
 */
export interface ScannedPluginPackage {
    location: URL;
    manifest: ScannedPluginManifest;
    alphaManifest?: BackstagePackageJson;
}
/**
 * @public
 */
export type ScannedPluginManifest = BackstagePackageJson & Required<Pick<BackstagePackageJson, 'main'>> & Required<Pick<BackstagePackageJson, 'backstage'>> & {
    backstage: {
        role: PackageRole;
    };
};
