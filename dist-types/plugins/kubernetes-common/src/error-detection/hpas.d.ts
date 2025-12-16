import { HorizontalPodAutoscaler } from 'kubernetes-models/autoscaling/v2';
import { DetectedError } from './types';
export declare const detectErrorsInHpa: (hpas: HorizontalPodAutoscaler[]) => DetectedError[];
