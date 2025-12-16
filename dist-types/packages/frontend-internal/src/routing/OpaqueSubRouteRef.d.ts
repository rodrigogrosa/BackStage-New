import { RouteRef, SubRouteRef } from '@backstage/frontend-plugin-api';
import { OpaqueType } from '@internal/opaque';
export declare const OpaqueSubRouteRef: OpaqueType<{
    public: SubRouteRef;
    versions: {
        readonly version: "v1";
        getParams(): string[];
        getParent(): RouteRef;
        getDescription(): string;
    };
}>;
