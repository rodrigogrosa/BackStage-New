import { AppIdentityProxy } from '../apis/implementations/IdentityApi/AppIdentityProxy';
import { BackstageRouteObject } from '../routing/types';
export declare const InternalAppContext: import("react").Context<{
    routeObjects: BackstageRouteObject[];
    appIdentityProxy: AppIdentityProxy;
} | undefined>;
