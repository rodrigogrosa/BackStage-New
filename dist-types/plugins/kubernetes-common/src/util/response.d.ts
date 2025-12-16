import { FetchResponse } from '@backstage/plugin-kubernetes-common';
import { GroupedResponses } from '../types';
/** @public */
export declare const groupResponses: (fetchResponse: FetchResponse[]) => GroupedResponses;
