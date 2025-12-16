type GithubAppConfig = {
    appId: number;
    slug?: string;
    name?: string;
    webhookUrl?: string;
    clientId: string;
    clientSecret: string;
    webhookSecret: string;
    privateKey: string;
};
export declare class GithubCreateAppServer {
    private baseUrl?;
    private webhookUrl?;
    static run(options: {
        org: string;
        permissions: string[];
    }): Promise<GithubAppConfig>;
    private readonly actionUrl;
    private readonly permissions;
    private constructor();
    private start;
    private formHandler;
    private listen;
}
export {};
