import { FC } from 'react';
import { ContainerScope } from './types';
/**
 * Props for PodLogs
 *
 * @public
 */
export interface PodLogsProps {
    containerScope: ContainerScope;
    previous?: boolean;
}
/**
 * Shows the logs for the given pod
 *
 * @public
 */
export declare const PodLogs: FC<PodLogsProps>;
