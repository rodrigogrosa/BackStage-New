import { ProviderDatabase } from '../database/types';
import { EntityProvider } from '@backstage/plugin-catalog-node';
export declare function connectEntityProviders(db: ProviderDatabase, providers: EntityProvider[]): Promise<void>;
