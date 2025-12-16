import { DetectedError } from './types';
import { Deployment } from 'kubernetes-models/apps/v1';
export declare const detectErrorsInDeployments: (deployments: Deployment[]) => DetectedError[];
