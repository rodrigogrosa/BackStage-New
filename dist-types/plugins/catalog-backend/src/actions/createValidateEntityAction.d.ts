import { ActionsRegistryService } from '@backstage/backend-plugin-api/alpha';
import { CatalogService } from '@backstage/plugin-catalog-node';
export declare const createValidateEntityAction: (options: {
    actionsRegistry: ActionsRegistryService;
    catalog: CatalogService;
}) => void;
