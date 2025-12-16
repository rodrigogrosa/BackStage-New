import { PolicyDecision } from '@backstage/plugin-permission-common';
import { PermissionPolicy, PolicyQuery, PolicyQueryUser } from '@backstage/plugin-permission-node';
export declare class AllowAllPermissionPolicy implements PermissionPolicy {
    handle(_request: PolicyQuery, _user?: PolicyQueryUser): Promise<PolicyDecision>;
}
