import { AuthService } from '@backstage/backend-plugin-api';
import { CatalogService } from '@backstage/plugin-catalog-node';
import { NotificationRecipientResolver } from '@backstage/plugin-notifications-node';
export declare class DefaultNotificationRecipientResolver implements NotificationRecipientResolver {
    private readonly auth;
    private readonly catalog;
    constructor(auth: AuthService, catalog: CatalogService);
    resolveNotificationRecipients(options: {
        entityRefs: string[];
        excludedEntityRefs?: string[];
    }): Promise<{
        userEntityRefs: string[];
    }>;
}
