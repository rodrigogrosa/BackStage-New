import { NotificationSettings } from '@backstage/plugin-notifications-common';
export declare const UserNotificationSettingsPanel: (props: {
    settings: NotificationSettings;
    onChange: (settings: NotificationSettings) => void;
    originNames?: Record<string, string>;
    topicNames?: Record<string, string>;
}) => import("react/jsx-runtime").JSX.Element;
