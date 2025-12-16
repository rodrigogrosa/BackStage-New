import { ExternalRouteRef } from '@backstage/frontend-plugin-api';
import { OpaqueType } from '@internal/opaque';
export declare const OpaqueExternalRouteRef: OpaqueType<{
    public: ExternalRouteRef;
    versions: {
        readonly version: "v1";
        getParams(): string[];
        getDescription(): string;
        getDefaultTarget(): string | undefined;
        setId(id: string): void;
    };
}>;
