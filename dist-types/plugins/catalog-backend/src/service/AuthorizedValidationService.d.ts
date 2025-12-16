import { CatalogProcessingOrchestrator, EntityProcessingRequest, EntityProcessingResult } from '../processing/types';
import { BackstageCredentials, PermissionsService } from '@backstage/backend-plugin-api';
export declare class AuthorizedValidationService {
    private readonly service;
    private readonly permissionApi;
    constructor(service: CatalogProcessingOrchestrator, permissionApi: PermissionsService);
    process(request: EntityProcessingRequest, credentials: BackstageCredentials): Promise<EntityProcessingResult>;
}
