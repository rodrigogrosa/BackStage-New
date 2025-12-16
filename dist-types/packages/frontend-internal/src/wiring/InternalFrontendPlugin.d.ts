import { Extension, FeatureFlagConfig, OverridableFrontendPlugin } from '@backstage/frontend-plugin-api';
import { JsonObject } from '@backstage/types';
import { OpaqueType } from '@internal/opaque';
export declare const OpaqueFrontendPlugin: OpaqueType<{
    public: OverridableFrontendPlugin;
    versions: {
        readonly version: "v1";
        readonly extensions: Extension<unknown>[];
        readonly featureFlags: FeatureFlagConfig[];
        readonly infoOptions?: {
            packageJson?: () => Promise<JsonObject>;
            manifest?: () => Promise<JsonObject>;
        };
    };
}>;
