/** @public */
type BitbucketServerRepository = {
    project: {
        key: string;
    };
    slug: string;
    description: string;
    links: Record<string, {
        href: string;
    }[]>;
    archived: boolean;
    defaultBranch: string;
};
/** @public */
type BitbucketServerProject = {
    key: string;
};
/** @public */
type BitbucketServerDefaultBranch = {
    id: string;
    displayId: string;
    type: string;
    latestCommit: string;
    latestChangeset: string;
    isDefault: boolean;
};
declare namespace BitbucketServerEvents {
    interface Event {
        eventKey: string;
    }
    export interface RefsChangedEvent extends Event {
        date: string;
        actor: Actor;
        repository: Repository;
        changes: Change[];
        commits: undefined;
        ToCommit: undefined;
    }
    type Actor = {
        name?: string;
        id: number;
    };
    type Change = {
        ref: {
            id: string;
            displayId: string;
            type: string;
        };
    };
    type Repository = {
        slug: string;
        id: number;
        name: string;
        project: BitbucketServerProject;
    };
    export {};
}
export type { BitbucketServerDefaultBranch, BitbucketServerProject, BitbucketServerEvents, BitbucketServerRepository, };
