import { Entity } from '@backstage/catalog-model';
import { JSX } from 'react';
export declare function buildFilterFn(filterFunction?: (entity: Entity) => boolean, filterExpression?: string): (entity: Entity) => boolean;
export declare function FilterWrapper(props: {
    entity: Entity;
    element: JSX.Element;
    filterFunction?: (entity: Entity) => boolean;
    filterExpression?: string;
}): import("react/jsx-runtime").JSX.Element | null;
