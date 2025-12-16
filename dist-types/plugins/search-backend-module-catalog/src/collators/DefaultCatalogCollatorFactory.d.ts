import { AuthService } from '@backstage/backend-plugin-api';
import { Config } from '@backstage/config';
import { CatalogService } from '@backstage/plugin-catalog-node';
import { Permission } from '@backstage/plugin-permission-common';
import { DocumentCollatorFactory } from '@backstage/plugin-search-common';
import { Readable } from 'stream';
import { CatalogCollatorEntityTransformer } from './CatalogCollatorEntityTransformer';
export type DefaultCatalogCollatorFactoryOptions = {
    auth: AuthService;
    catalog: CatalogService;
    entityTransformer?: CatalogCollatorEntityTransformer;
};
/**
 * Collates entities from the Catalog into documents for the search backend.
 */
export declare class DefaultCatalogCollatorFactory implements DocumentCollatorFactory {
    readonly type = "software-catalog";
    readonly visibilityPermission: Permission;
    private locationTemplate;
    private filter?;
    private batchSize;
    private readonly catalog;
    private entityTransformer;
    private auth;
    static fromConfig(configRoot: Config, options: DefaultCatalogCollatorFactoryOptions): DefaultCatalogCollatorFactory;
    private constructor();
    getCollator(): Promise<Readable>;
    private execute;
    private applyArgsToFormat;
}
