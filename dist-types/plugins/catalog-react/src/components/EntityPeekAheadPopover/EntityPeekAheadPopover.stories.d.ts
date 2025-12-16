import { ComponentType, PropsWithChildren } from 'react';
import { EntityPeekAheadPopoverProps } from './EntityPeekAheadPopover';
import { CompoundEntityRef } from '@backstage/catalog-model';
declare const _default: {
    title: string;
    decorators: ((Story: ComponentType<PropsWithChildren<{}>>) => import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>>)[];
};
export default _default;
export declare const Default: {
    (args: EntityPeekAheadPopoverProps): import("react/jsx-runtime").JSX.Element;
    args: {
        entityRef: string;
    };
};
export declare const User: {
    (args: EntityPeekAheadPopoverProps): import("react/jsx-runtime").JSX.Element;
    args: {
        entityRef: string;
    };
};
export declare const NotFound: {
    (args: EntityPeekAheadPopoverProps): import("react/jsx-runtime").JSX.Element;
    args: {
        entityRef: string;
    };
};
export declare const SlowCatalogItem: {
    (args: EntityPeekAheadPopoverProps): import("react/jsx-runtime").JSX.Element;
    args: {
        entityRef: string;
    };
};
export declare const TableOfItems: {
    (args: {
        data: CompoundEntityRef[];
    }): import("react/jsx-runtime").JSX.Element;
    args: {
        data: {
            name: string;
            kind: string;
            namespace: string;
        }[];
    };
};
