import { BackstageCredentials, PermissionsService } from '@backstage/backend-plugin-api';
import { LocationAnalyzer } from '@backstage/plugin-catalog-node';
import { AnalyzeLocationRequest } from '@backstage/plugin-catalog-common';
import { AnalyzeLocationResponse } from '@backstage/plugin-catalog-common';
export declare class AuthorizedLocationAnalyzer implements LocationAnalyzer {
    private readonly service;
    private readonly permissionApi;
    constructor(service: LocationAnalyzer, permissionApi: PermissionsService);
    analyzeLocation(request: AnalyzeLocationRequest, credentials: BackstageCredentials): Promise<AnalyzeLocationResponse>;
}
