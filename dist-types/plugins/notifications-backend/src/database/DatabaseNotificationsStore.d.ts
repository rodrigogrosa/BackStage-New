import { NotificationSeverity } from '@backstage/plugin-notifications-common';
export declare const normalizeSeverity: (input?: string) => NotificationSeverity;
export declare const generateSettingsHash: (user: string, channel: string, origin: string, topic: string | null) => string;
