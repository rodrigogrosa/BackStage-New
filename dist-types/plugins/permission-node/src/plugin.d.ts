import { PermissionPolicy } from '@backstage/plugin-permission-node';
/**
 * Allows supplying policies to the permissions backend
 *
 * @alpha
 */
export type PolicyExtensionPoint = {
    setPolicy(policy: PermissionPolicy): void;
};
/**
 * Allows supplying policies to the permissions backend
 *
 * @alpha
 */
export declare const policyExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<PolicyExtensionPoint>;
