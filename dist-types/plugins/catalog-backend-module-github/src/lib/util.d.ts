import { GithubTopicFilters } from '../providers/GithubEntityProviderConfig';
export declare function parseGithubOrgUrl(urlString: string): {
    org: string;
};
export declare function satisfiesTopicFilter(topics: string[], topicFilter: GithubTopicFilters | undefined): Boolean;
export declare function satisfiesForkFilter(allowForks: boolean | true, isFork: boolean | false): Boolean;
export declare function splitTeamSlug(slug: string): [string, string];
export declare function satisfiesVisibilityFilter(visibilities: string[], visibility: string): Boolean;
