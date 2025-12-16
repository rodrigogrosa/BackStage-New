import { AvailableRepositories } from './types';
export declare const RepoUrlPickerRepoName: (props: {
    repoName?: string;
    allowedRepos?: string[];
    onChange: (chosenRepo: AvailableRepositories) => void;
    rawErrors: string[];
    availableRepos?: AvailableRepositories[];
    isDisabled?: boolean;
}) => import("react/jsx-runtime").JSX.Element;
