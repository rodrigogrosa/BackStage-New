import { NotificationSendOptions } from './DefaultNotificationService';
/** @public */
export interface NotificationService {
    send(options: NotificationSendOptions): Promise<void>;
}
