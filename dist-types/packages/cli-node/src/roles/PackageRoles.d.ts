import { PackageRole, PackageRoleInfo } from './types';
/**
 * Utilities for working with Backstage package roles.
 *
 * @public
 */
export declare class PackageRoles {
    /**
     * Get the associated info for a package role.
     */
    static getRoleInfo(role: string): PackageRoleInfo;
    /**
     * Given package JSON data, get the package role.
     */
    static getRoleFromPackage(pkgJson: unknown): PackageRole | undefined;
    /**
     * Attempt to detect the role of a package from its package.json.
     */
    static detectRoleFromPackage(pkgJson: unknown): PackageRole | undefined;
}
