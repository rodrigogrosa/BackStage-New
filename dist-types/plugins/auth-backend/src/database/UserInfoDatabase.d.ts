import { AuthDatabase } from './AuthDatabase';
import { JsonObject } from '@backstage/types';
type UserInfo = {
    claims: JsonObject;
};
export declare class UserInfoDatabase {
    private readonly client;
    private constructor();
    addUserInfo(userInfo: UserInfo): Promise<void>;
    getUserInfo(userEntityRef: string): Promise<UserInfo | undefined>;
    static create(options: {
        database: AuthDatabase;
    }): Promise<UserInfoDatabase>;
}
export {};
