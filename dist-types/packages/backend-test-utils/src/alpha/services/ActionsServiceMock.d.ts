import { ActionsService } from '@backstage/backend-plugin-api/alpha';
/**
 * @alpha
 */
export declare namespace actionsServiceMock {
    const factory: () => import("@backstage/backend-plugin-api").ServiceFactory<ActionsService, "plugin", "singleton">;
    const mock: (partialImpl?: Partial<ActionsService> | undefined) => import("./simpleMock").ServiceMock<ActionsService>;
}
