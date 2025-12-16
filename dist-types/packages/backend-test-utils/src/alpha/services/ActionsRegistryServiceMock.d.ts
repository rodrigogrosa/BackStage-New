import { LoggerService } from '@backstage/backend-plugin-api';
import { MockActionsRegistry } from './MockActionsRegistry';
import { ActionsRegistryService } from '@backstage/backend-plugin-api/alpha';
/**
 * @alpha
 */
export declare function actionsRegistryServiceMock(options?: {
    logger: LoggerService;
}): MockActionsRegistry;
/**
 * @alpha
 */
export declare namespace actionsRegistryServiceMock {
    const factory: () => import("@backstage/backend-plugin-api").ServiceFactory<ActionsRegistryService, "plugin", "singleton">;
    const mock: (partialImpl?: Partial<ActionsRegistryService> | undefined) => import("./simpleMock").ServiceMock<ActionsRegistryService>;
}
