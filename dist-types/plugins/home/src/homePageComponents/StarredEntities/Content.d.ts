import { ReactNode } from 'react';
/**
 * Props for the StarredEntities component
 *
 * @public
 */
export type StarredEntitiesProps = {
    noStarredEntitiesMessage?: ReactNode | undefined;
    groupByKind?: boolean;
};
/**
 * A component to display a list of starred entities for the user.
 *
 * @public
 */
export declare const Content: ({ noStarredEntitiesMessage, groupByKind, }: StarredEntitiesProps) => import("react/jsx-runtime").JSX.Element;
