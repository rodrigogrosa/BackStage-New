import { ConditionalPolicyDecision } from '@backstage/plugin-permission-common';
export type ResourcePolicyDecision = ConditionalPolicyDecision & {
    resourceRef: string;
};
