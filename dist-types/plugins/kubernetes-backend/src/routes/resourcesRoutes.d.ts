import express from 'express';
import { KubernetesObjectsProvider } from '@backstage/plugin-kubernetes-node';
import { HttpAuthService } from '@backstage/backend-plugin-api';
import { PermissionEvaluator } from '@backstage/plugin-permission-common';
import { CatalogService } from '@backstage/plugin-catalog-node';
export declare const addResourceRoutesToRouter: (router: express.Router, catalog: CatalogService, objectsProvider: KubernetesObjectsProvider, httpAuth: HttpAuthService, permissionApi: PermissionEvaluator) => void;
