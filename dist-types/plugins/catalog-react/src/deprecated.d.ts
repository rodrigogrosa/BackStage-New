import { PropsWithChildren } from 'react';
import { DefaultEntityFilters, EntityListContextProps } from './hooks/useEntityListProvider';
/**
 * @public
 * @deprecated Moved to `@backstage/plugin-catalog-react/testUtils`
 */
export declare function MockEntityListContextProvider<T extends DefaultEntityFilters = DefaultEntityFilters>(props: PropsWithChildren<{
    value?: Partial<EntityListContextProps<T>>;
}>): import("react/jsx-runtime").JSX.Element;
/**
 * Creates new context for entity listing and filtering.
 *
 * @public
 * @deprecated Please use `EntityListProvider` and `EntityListProvider` instead.
 */
export declare const EntityListContext: import("react").Context<EntityListContextProps<any> | undefined>;
