import { ActionsRegistryService } from '@backstage/backend-plugin-api/alpha';
import { CatalogService } from '@backstage/plugin-catalog-node';
export declare const createGetCatalogEntityAction: ({ catalog, actionsRegistry, }: {
    catalog: CatalogService;
    actionsRegistry: ActionsRegistryService;
}) => void;
