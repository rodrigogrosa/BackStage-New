import { AppIdentityProxy } from '../../../core-app-api/src/apis/implementations/IdentityApi/AppIdentityProxy';
import { BackstageRouteObject } from '../routing/types';
export declare const InternalAppContext: import("react").Context<{
    appIdentityProxy: AppIdentityProxy;
    routeObjects: BackstageRouteObject[];
} | undefined>;
