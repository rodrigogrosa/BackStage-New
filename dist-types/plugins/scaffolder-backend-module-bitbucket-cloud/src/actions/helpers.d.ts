export declare const getBitbucketClient: (config: {
    token?: string;
    username?: string;
    appPassword?: string;
}) => import("bitbucket").APIClient;
export declare const getAuthorizationHeader: (config: {
    username?: string;
    appPassword?: string;
    token?: string;
}) => string;
