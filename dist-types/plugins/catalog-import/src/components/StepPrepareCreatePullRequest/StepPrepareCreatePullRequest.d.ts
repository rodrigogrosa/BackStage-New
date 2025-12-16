import { Entity } from '@backstage/catalog-model';
import { ReactNode } from 'react';
import { NestedValue, UseFormReturn } from 'react-hook-form';
import { AnalyzeResult } from '../../api';
import { PartialEntity } from '../../types';
import { PrepareResult } from '../useImportState';
type FormData = {
    title: string;
    body: string;
    componentName: string;
    owner: string;
    useCodeowners: boolean;
};
/**
 * Helper for unpacking NestedValue into the underlying type.
 *
 * @public
 * @deprecated This is a copy of the type from react-hook-form, and will be removed in a future release
 */
export type UnpackNestedValue<T> = T extends NestedValue<infer U> ? U : T extends Date | FileList | File | Blob ? T : T extends object ? {
    [K in keyof T]: UnpackNestedValue<T[K]>;
} : T;
/**
 * Props for {@link StepPrepareCreatePullRequest}.
 *
 * @public
 */
export interface StepPrepareCreatePullRequestProps {
    analyzeResult: Extract<AnalyzeResult, {
        type: 'repository';
    }>;
    onPrepare: (result: PrepareResult, opts?: {
        notRepeatable?: boolean;
    }) => void;
    onGoBack?: () => void;
    renderFormFields: (props: Pick<UseFormReturn<FormData>, 'register' | 'setValue' | 'formState'> & {
        values: UnpackNestedValue<FormData>;
        groups: string[];
        groupsLoading: boolean;
    }) => ReactNode;
}
export declare function generateEntities(entities: PartialEntity[], componentName: string, owner?: string): Entity[];
/**
 * Prepares a pull request.
 *
 * @public
 */
export declare const StepPrepareCreatePullRequest: (props: StepPrepareCreatePullRequestProps) => import("react/jsx-runtime").JSX.Element;
export {};
