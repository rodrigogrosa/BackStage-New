import { PrepareResult, ReviewResult } from '../useImportState';
type Props = {
    prepareResult: PrepareResult;
    onReview: (result: ReviewResult) => void;
    onGoBack?: () => void;
};
export declare const StepReviewLocation: ({ prepareResult, onReview, onGoBack, }: Props) => import("react/jsx-runtime").JSX.Element;
export {};
