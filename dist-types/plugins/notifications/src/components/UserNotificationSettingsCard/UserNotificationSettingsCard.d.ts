type FormatContextType = {
    formatOriginName: (id: string) => string;
    formatTopicName: (id: string) => string;
};
export declare const useNotificationFormat: () => FormatContextType;
type Props = {
    children: React.ReactNode;
    originMap: Record<string, string> | undefined;
    topicMap: Record<string, string> | undefined;
};
export declare const NotificationFormatProvider: ({ children, originMap, topicMap, }: Props) => import("react/jsx-runtime").JSX.Element;
/** @public */
export declare const UserNotificationSettingsCard: (props: {
    originNames?: Record<string, string>;
    topicNames?: Record<string, string>;
}) => import("react/jsx-runtime").JSX.Element;
export {};
