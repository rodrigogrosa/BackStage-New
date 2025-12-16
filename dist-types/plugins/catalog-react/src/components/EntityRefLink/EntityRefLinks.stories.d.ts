import { ComponentType, PropsWithChildren } from 'react';
import { EntityRefLinksProps } from './EntityRefLinks';
import { CompoundEntityRef } from '@backstage/catalog-model';
declare const _default: {
    title: string;
    decorators: ((Story: ComponentType<PropsWithChildren<{}>>) => import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>>)[];
};
export default _default;
export declare const Default: {
    (args: EntityRefLinksProps<string | CompoundEntityRef>): import("react/jsx-runtime").JSX.Element;
    args: {
        entityRefs: string[];
    };
};
