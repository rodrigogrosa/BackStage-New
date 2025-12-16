import { ReactNode } from 'react';
import { Permission, ResourcePermission } from '@backstage/plugin-permission-common';
/**
 * Properties for {@link RequirePermission}
 *
 * @public
 */
export type RequirePermissionProps = ({
    permission: Exclude<Permission, ResourcePermission>;
    resourceRef?: never;
} | {
    permission: ResourcePermission;
    resourceRef: string | undefined;
}) & {
    /**
     * The error page to be displayed if the user is not allowed access.
     *
     * Defaults to the `NotFoundErrorPage` app component.
     */
    errorPage?: ReactNode;
    children: ReactNode;
};
/**
 * A boundary that only renders its child elements if the user has the specified permission.
 *
 * While loading, nothing will be rendered. If the user does not have
 * permission, the `errorPage` element will be rendered, falling back
 * to the `NotFoundErrorPage` app component if no `errorPage` is provider.
 *
 * @public
 */
export declare function RequirePermission(props: RequirePermissionProps): JSX.Element | null;
