import { ComponentType, PropsWithChildren } from 'react';
import { EntityRefLinkProps } from './EntityRefLink';
declare const _default: {
    title: string;
    decorators: ((Story: ComponentType<PropsWithChildren<{}>>) => import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>>)[];
};
export default _default;
export declare const Default: {
    (args: EntityRefLinkProps): import("react/jsx-runtime").JSX.Element;
    args: {
        entityRef: string;
    };
};
