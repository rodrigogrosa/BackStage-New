import { AuditorService, AuthService, HttpAuthService, LoggerService, PermissionsService } from '@backstage/backend-plugin-api';
import { Config } from '@backstage/config';
import { LocationAnalyzer } from '@backstage/plugin-catalog-node';
import express from 'express';
import { EntitiesCatalog } from '../catalog/types';
import { CatalogProcessingOrchestrator } from '../processing/types';
import { LocationService, RefreshService } from './types';
/**
 * Options used by {@link createRouter}.
 */
export interface RouterOptions {
    entitiesCatalog?: EntitiesCatalog;
    locationAnalyzer?: LocationAnalyzer;
    locationService: LocationService;
    orchestrator: CatalogProcessingOrchestrator;
    refreshService?: RefreshService;
    logger: LoggerService;
    config: Config;
    permissionIntegrationRouter?: express.Router;
    auth: AuthService;
    httpAuth: HttpAuthService;
    permissionsService: PermissionsService;
    auditor: AuditorService;
    enableRelationsCompatibility?: boolean;
}
/**
 * Creates a catalog router.
 */
export declare function createRouter(options: RouterOptions): Promise<express.Router>;
