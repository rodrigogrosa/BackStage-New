import { ReactNode } from 'react';
import type { V2HorizontalPodAutoscaler } from '@kubernetes/client-node';
/** @public */
export declare const HorizontalPodAutoscalerDrawer: (props: {
    hpa: V2HorizontalPodAutoscaler;
    expanded?: boolean;
    children?: ReactNode;
}) => import("react/jsx-runtime").JSX.Element;
