import { PermissionsService } from '@backstage/backend-plugin-api';
import { AuthorizePermissionRequest, AuthorizePermissionResponse, AuthorizeResult, QueryPermissionRequest, QueryPermissionResponse } from '@backstage/plugin-permission-common';
export declare class MockPermissionsService implements PermissionsService {
    #private;
    constructor(options?: {
        result: AuthorizeResult.ALLOW | AuthorizeResult.DENY;
    });
    authorize(requests: AuthorizePermissionRequest[]): Promise<AuthorizePermissionResponse[]>;
    authorizeConditional(requests: QueryPermissionRequest[]): Promise<QueryPermissionResponse[]>;
}
