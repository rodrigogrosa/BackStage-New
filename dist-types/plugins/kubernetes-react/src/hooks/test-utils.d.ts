import { ReactNode } from 'react';
import { ClientPodStatus, ClusterAttributes } from '@backstage/plugin-kubernetes-common';
export declare const kubernetesProviders: (groupedResponses?: any, podsWithErrors?: Set<string>, podNameToMetrics?: Map<string, ClientPodStatus[]>, cluster?: ClusterAttributes) => (node: ReactNode) => import("react/jsx-runtime").JSX.Element;
