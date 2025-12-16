import { ReactElement, ReactNode } from 'react';
import { Permission, ResourcePermission } from '@backstage/plugin-permission-common';
/**
 * Returns a React Router Route which only renders the element when authorized. If unauthorized, the Route will render a
 * NotFoundErrorPage (see {@link @backstage/core-app-api#AppComponents}).
 *
 * @public
 * @deprecated This component no longer works with the most recent version of `@backstage/core-app-api` and react-router v6, use {@link RequirePermission} instead.
 */
export declare const PermissionedRoute: (props: {
    caseSensitive?: boolean;
    children?: ReactNode;
    element?: ReactElement | null;
    path?: string;
    errorComponent?: ReactElement | null;
} & ({
    permission: Exclude<Permission, ResourcePermission>;
    resourceRef?: never;
} | {
    permission: ResourcePermission;
    resourceRef: string | undefined;
})) => import("react/jsx-runtime").JSX.Element;
