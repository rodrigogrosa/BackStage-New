import { FC } from 'react';
import { Pod } from 'kubernetes-models/v1/Pod';
import { DetectedError } from '@backstage/plugin-kubernetes-common';
/**
 * Props for FixDialog
 *
 * @public
 */
export interface FixDialogProps {
    open?: boolean;
    clusterName: string;
    pod: Pod;
    error: DetectedError;
}
/**
 * A dialog for fixing detected Kubernetes errors
 *
 * @public
 */
export declare const FixDialog: FC<FixDialogProps>;
