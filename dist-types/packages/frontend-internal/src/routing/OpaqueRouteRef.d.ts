import { RouteRef } from '@backstage/frontend-plugin-api';
import { OpaqueType } from '@internal/opaque';
export declare const OpaqueRouteRef: OpaqueType<{
    public: RouteRef;
    versions: {
        readonly version: "v1";
        getParams(): string[];
        getDescription(): string;
        alias: string | undefined;
        setId(id: string): void;
    };
}>;
