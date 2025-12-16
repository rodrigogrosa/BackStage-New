import { Octokit } from 'octokit';
export interface OctokitProviderService {
    getOctokit: (url: string) => Promise<Octokit>;
}
export declare const octokitProviderServiceRef: import("@backstage/backend-plugin-api").ServiceRef<OctokitProviderService, "root", "singleton">;
