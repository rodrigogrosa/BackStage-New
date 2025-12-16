import { Config } from '@backstage/config';
import { ExternalTokenHandler } from './types';
export type LegacyConfigWrapper = {
    legacy: boolean;
    config: Config;
};
type LegacyTokenHandlerContext = {
    key: Uint8Array;
    subject: string;
};
type LegacyTokenHandlerOverloaded = ExternalTokenHandler<LegacyTokenHandlerContext> & {
    initialize(ctx: {
        options: Config;
        legacy: true;
    }): LegacyTokenHandlerContext;
};
export declare const legacyTokenHandler: LegacyTokenHandlerOverloaded;
export {};
