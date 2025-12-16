import { RequestDetails } from '@backstage/plugin-events-node';
import { OctokitProviderService } from './octokitProviderService';
export type AppIdResolver = (request: RequestDetails) => Promise<number | undefined>;
/**
 * Helps with resolving what app ID (if any) that sent a webhook event.
 */
export declare function createAppIdResolver(octokitProvider: OctokitProviderService): AppIdResolver;
