import type { HttpAuthService, PermissionsService } from '@backstage/backend-plugin-api';
import { type BasicPermission } from '@backstage/plugin-permission-common';
import express from 'express';
export declare function requirePermission(permissionApi: PermissionsService, permissionRequired: BasicPermission, httpAuth: HttpAuthService, req: express.Request): Promise<void>;
