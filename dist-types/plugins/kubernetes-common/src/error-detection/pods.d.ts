import { Pod } from 'kubernetes-models/v1';
import { DetectedError } from './types';
export declare const detectErrorsInPods: (pods: Pod[]) => DetectedError[];
