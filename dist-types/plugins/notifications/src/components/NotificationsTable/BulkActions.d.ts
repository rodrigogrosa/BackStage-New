import { Notification } from '@backstage/plugin-notifications-common';
export declare const BulkActions: ({ selectedNotifications, notifications, isUnread, onSwitchReadStatus, onSwitchSavedStatus, onMarkAllRead, }: {
    selectedNotifications: Set<Notification["id"]>;
    notifications: Notification[];
    isUnread?: boolean;
    onSwitchReadStatus: (ids: Notification["id"][], newStatus: boolean) => void;
    onSwitchSavedStatus: (ids: Notification["id"][], newStatus: boolean) => void;
    onMarkAllRead?: () => void;
}) => import("react/jsx-runtime").JSX.Element;
