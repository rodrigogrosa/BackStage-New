import * as React from 'react';
import { IconComponent } from '@backstage/core-plugin-api';
import { NotificationSeverity } from '@backstage/plugin-notifications-common';
declare module 'notistack' {
    interface VariantOverrides {
        low: true;
        normal: true;
        high: true;
        critical: true;
    }
}
/**
 * @public
 */
export type NotificationSnackbarProperties = {
    enabled?: boolean;
    autoHideDuration?: number | null;
    anchorOrigin?: {
        vertical: 'top' | 'bottom';
        horizontal: 'left' | 'center' | 'right';
    };
    dense?: boolean;
    maxSnack?: number;
    snackStyle?: React.CSSProperties;
    iconVariant?: Partial<Record<NotificationSeverity, React.ReactNode>>;
    Components?: {
        [key in NotificationSeverity]: React.JSXElementConstructor<any>;
    };
};
/**
 * @public
 */
export type NotificationsSideBarItemProps = {
    webNotificationsEnabled?: boolean;
    titleCounterEnabled?: boolean;
    /**
     * @deprecated Use `snackbarProps` instead.
     */
    snackbarEnabled?: boolean;
    /**
     * @deprecated Use `snackbarProps` instead.
     */
    snackbarAutoHideDuration?: number | null;
    snackbarProps?: NotificationSnackbarProperties;
    className?: string;
    icon?: IconComponent;
    text?: string;
    disableHighlight?: boolean;
    noTrack?: boolean;
};
/** @public */
export declare const NotificationsSidebarItem: (props?: NotificationsSideBarItemProps) => import("react/jsx-runtime").JSX.Element;
