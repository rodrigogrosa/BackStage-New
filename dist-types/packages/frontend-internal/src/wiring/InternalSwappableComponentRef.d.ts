import { SwappableComponentRef } from '@backstage/frontend-plugin-api';
import { OpaqueType } from '@internal/opaque';
export declare const OpaqueSwappableComponentRef: OpaqueType<{
    public: SwappableComponentRef;
    versions: {
        readonly version: "v1";
        readonly transformProps?: (props: object) => object;
        readonly defaultComponent: (props: object) => JSX.Element | null;
    };
}>;
