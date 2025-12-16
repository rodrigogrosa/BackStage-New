import { Repository } from './types';
import { ReportIssueProps } from './ReportIssue';
export type ReportIssueAddonContentProps = ReportIssueProps & {
    repository: Repository;
};
export declare const ReportIssueAddonContent: ({ debounceTime, templateBuilder, repository, }: ReportIssueAddonContentProps) => import("react/jsx-runtime").JSX.Element | null;
