import { ClientContainerStatus } from '@backstage/plugin-kubernetes-common';
import { IContainer, IContainerStatus } from 'kubernetes-models/v1';
import { FC } from 'react';
import { PodScope } from '../PodLogs';
/**
 * Props for ContainerCard
 *
 * @public
 */
export interface ContainerCardProps {
    podScope: PodScope;
    containerSpec?: IContainer;
    containerStatus: IContainerStatus;
    containerMetrics?: ClientContainerStatus;
}
/**
 * Shows details about a container within a pod
 *
 * @public
 */
export declare const ContainerCard: FC<ContainerCardProps>;
