export interface AzurePrOptions {
    tenantUrl: string;
    title: string;
    project: string;
    branchName: string;
    repository: string;
    token: string;
    fileContent: string;
    fileName: string;
    description: string;
}
export interface CreateAzurePr {
    sourceRefName: string;
    targetRefName: string;
    title: string;
    description: string;
}
export interface AzureRepo {
    id: string;
    name: string;
    defaultBranch: string;
}
export interface AzureRef {
    name: string;
    objectId: string;
}
export interface AzureCommit {
    comment: string;
    changes: {
        changeType: string;
        item: {
            path: string;
        };
        newContent: {
            content: string;
            contentType: 'rawtext';
        };
    }[];
}
export interface AzureRefUpdate {
    repositoryId: string;
    name: string;
    oldObjectId: string;
    newObjectId: string;
}
export interface AzurePushResult {
    refUpdates: AzureRefUpdate[];
}
export interface AzurePush {
    refUpdates: {
        name: string;
        oldObjectId: string;
    }[];
    commits: AzureCommit[];
}
export interface AzurePrResult {
    pullRequestId: string;
    repository: {
        name: string;
        webUrl: string;
    };
}
export interface RepoApiClientOptions {
    project: string;
    tenantUrl: string;
}
export interface NewBranchOptions {
    fileContent: string;
    fileName: string;
    title: string;
    branchName: string;
    repoName: string;
    sourceBranch: AzureRef;
}
export interface CreatePrOptions {
    repoName: string;
    sourceName: string;
    targetName: string;
    description: string;
    title: string;
}
export declare class RepoApiClient {
    private createEndpoint;
    private _options;
    constructor(_options: RepoApiClientOptions);
    private get;
    private post;
    getRepository(repositoryName: string, token: string): Promise<AzureRepo>;
    getDefaultBranch(repo: AzureRepo, token: string): Promise<AzureRef>;
    pushNewBranch(options: NewBranchOptions, token: string): Promise<AzureRefUpdate>;
    createPullRequest(options: CreatePrOptions, token: string): Promise<AzurePrResult>;
}
export declare function createAzurePullRequest(options: AzurePrOptions, client?: RepoApiClient | undefined): Promise<AzurePrResult>;
