import { JsonValue } from '@backstage/types';
/** @public */
export type NotificationSeverity = 'critical' | 'high' | 'normal' | 'low';
/** @public */
export type NotificationPayload = {
    /**
     * Notification title
     */
    title: string;
    /**
     * Optional longer description for the notification
     */
    description?: string;
    /**
     * Optional link where the notification is pointing to
     */
    link?: string;
    /**
     * Notification severity, defaults to 'normal'
     */
    severity?: NotificationSeverity;
    /**
     * Optional notification topic
     */
    topic?: string;
    /**
     * Notification scope, can be used to re-send same notifications in case
     * the scope and origin matches.
     */
    scope?: string;
    /**
     * Optional notification icon
     */
    icon?: string;
    /**
     * Optional additional customizable metadata.
     */
    metadata?: {
        [KMetadataKey in string]?: JsonValue;
    };
};
/** @public */
export type Notification = {
    /**
     * Unique identifier for the notification
     */
    id: string;
    /**
     * The user entity reference that the notification is targeted to or null
     * for broadcast notifications
     */
    user: string | null;
    /**
     * Notification creation date
     */
    created: Date;
    /**
     * If user has saved the notification, the date when it was saved
     */
    saved?: Date;
    /**
     * If user has read the notification, the date when it was read
     */
    read?: Date;
    /**
     * If the notification has been updated due to it being in the same scope
     * and from same origin as previous notification, the date when it was updated
     */
    updated?: Date;
    /**
     * Origin of the notification as in the reference to sender
     */
    origin: string;
    /**
     * Actual notification payload
     */
    payload: NotificationPayload;
};
/** @public */
export type NotificationStatus = {
    /**
     * Total number of unread notifications for the user
     */
    unread: number;
    /**
     * Total number of read notifications for the user
     */
    read: number;
};
/** @public */
export type NewNotificationSignal = {
    action: 'new_notification';
    notification_id: string;
};
/** @public */
export type NotificationReadSignal = {
    action: 'notification_read' | 'notification_unread';
    notification_ids: string[];
};
/** @public */
export type NotificationSignal = NewNotificationSignal | NotificationReadSignal;
/**
 * @public
 */
export type NotificationProcessorFilters = {
    minSeverity?: NotificationSeverity;
    maxSeverity?: NotificationSeverity;
    excludedTopics?: string[];
};
/**
 * @public
 */
export type TopicSetting = {
    /**
     * Topic identifier
     */
    id: string;
    /**
     * Whether notifications for this topic are enabled
     */
    enabled: boolean;
};
/**
 * @public
 */
export type OriginSetting = {
    /**
     * Origin identifier
     */
    id: string;
    /**
     * Whether notifications from this origin are enabled
     */
    enabled: boolean;
    /**
     * Optional array of topic-specific settings
     */
    topics?: TopicSetting[];
};
/**
 * @public
 */
export type ChannelSetting = {
    /**
     * Channel identifier
     */
    id: string;
    /**
     * Optional flag to enable/disable the channel by default.
     * If not set, defaults to true for backwards compatibility.
     * When set to false, the channel uses an opt-in strategy.
     */
    enabled?: boolean;
    /**
     * Array of origin settings for this channel
     */
    origins: OriginSetting[];
};
/**
 * @public
 */
export type NotificationSettings = {
    /**
     * Array of channel settings
     */
    channels: ChannelSetting[];
};
