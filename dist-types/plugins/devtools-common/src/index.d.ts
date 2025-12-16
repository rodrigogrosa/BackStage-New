/**
 * Common types and permissions for the DevTools frontend and backend plugins.
 *
 * @packageDocumentation
 */
export type { ConfigError, ConfigInfo, DevToolsInfo, Endpoint, ExternalDependency, PackageDependency, } from './types';
export { ExternalDependencyStatus } from './types';
export { devToolsAdministerPermission, devToolsConfigReadPermission, devToolsExternalDependenciesReadPermission, devToolsInfoReadPermission, devToolsPermissions, } from './permissions';
