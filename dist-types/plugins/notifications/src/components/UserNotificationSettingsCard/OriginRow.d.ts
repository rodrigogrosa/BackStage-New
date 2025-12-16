import { NotificationSettings, OriginSetting } from '@backstage/plugin-notifications-common';
export declare const OriginRow: (props: {
    origin: OriginSetting;
    settings: NotificationSettings;
    handleChange: (channel: string, origin: string, topic: string | null, enabled: boolean) => void;
    open: boolean;
    handleRowToggle: (originId: string) => void;
}) => import("react/jsx-runtime").JSX.Element;
