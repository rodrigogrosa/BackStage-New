import { UserInfoService, BackstageUserInfo, DiscoveryService, BackstageCredentials } from '@backstage/backend-plugin-api';
export type Options = {
    discovery: DiscoveryService;
};
export declare class DefaultUserInfoService implements UserInfoService {
    private readonly discovery;
    constructor(options: Options);
    getUserInfo(credentials: BackstageCredentials): Promise<BackstageUserInfo>;
}
