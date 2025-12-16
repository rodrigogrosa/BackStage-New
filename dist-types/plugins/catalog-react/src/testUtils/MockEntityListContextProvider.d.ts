import { PropsWithChildren } from 'react';
import { DefaultEntityFilters, EntityListContextProps } from '@backstage/plugin-catalog-react';
/**
 * Simplifies testing of code that uses the entity list hooks.
 *
 * @public
 */
export declare function MockEntityListContextProvider<T extends DefaultEntityFilters = DefaultEntityFilters>(props: PropsWithChildren<{
    value?: Partial<EntityListContextProps<T>>;
}>): import("react/jsx-runtime").JSX.Element;
