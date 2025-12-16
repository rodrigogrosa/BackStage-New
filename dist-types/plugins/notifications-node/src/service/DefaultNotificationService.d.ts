import { NotificationService } from './NotificationService';
import { AuthService, DiscoveryService } from '@backstage/backend-plugin-api';
import { NotificationPayload } from '@backstage/plugin-notifications-common';
/** @public */
export type NotificationServiceOptions = {
    auth: AuthService;
    discovery: DiscoveryService;
};
/** @public */
export type NotificationRecipients = {
    type: 'entity';
    /**
     * Entity references to send the notifications to
     */
    entityRef: string | string[];
    /**
     * Optional entity reference(s) to filter out of the resolved recipients.
     * Usually the currently logged-in user for preventing sending notification
     * of user action to him/herself.
     */
    excludeEntityRef?: string | string[];
} | {
    type: 'broadcast';
};
/** @public */
export type NotificationSendOptions = {
    recipients: NotificationRecipients;
    payload: NotificationPayload;
};
/** @public */
export declare class DefaultNotificationService implements NotificationService {
    private readonly discovery;
    private readonly auth;
    private constructor();
    static create(options: NotificationServiceOptions): DefaultNotificationService;
    send(notification: NotificationSendOptions): Promise<void>;
}
