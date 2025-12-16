import { Models } from '../models';
/** @public */
export declare namespace Events {
    /** @public */
    interface RepoEvent {
        repository: Models.Repository & {
            workspace: Models.Workspace;
        };
        actor: Models.Account;
    }
    /** @public */
    interface RepoPushEvent extends RepoEvent {
        push: RepoPush;
    }
    /** @public */
    interface RepoUpdatedEvent extends RepoEvent {
        changes: RepoChanges;
    }
    /** @public */
    interface RepoChanges {
        description?: RepoChange<string>;
        full_name?: RepoChange<string>;
        language?: RepoChange<string>;
        links?: RepoChange<Pick<Models.RepositoryLinks, 'avatar' | 'html' | 'self'>>;
        name?: RepoChange<string>;
        website?: RepoChange<string>;
    }
    /** @public */
    interface RepoChange<T> {
        new: T;
        old: T;
    }
    /** @public */
    interface RepoPush {
        changes: Change[];
    }
    /** @public */
    interface Change {
        old: Models.Branch;
        new: Models.Branch;
        truncated: boolean;
        created: boolean;
        forced: boolean;
        closed: boolean;
        links: ChangeLinks;
        commits: Models.Commit[];
    }
    /** @public */
    interface ChangeLinks {
        commits: Models.Link;
        diff: Models.Link;
        html: Models.Link;
    }
}
