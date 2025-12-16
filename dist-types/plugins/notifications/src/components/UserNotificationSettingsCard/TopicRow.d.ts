import { NotificationSettings, OriginSetting, TopicSetting } from '@backstage/plugin-notifications-common';
export declare const TopicRow: (props: {
    topic: TopicSetting;
    origin: OriginSetting;
    settings: NotificationSettings;
    handleChange: (channel: string, origin: string, topic: string | null, enabled: boolean) => void;
}) => import("react/jsx-runtime").JSX.Element;
