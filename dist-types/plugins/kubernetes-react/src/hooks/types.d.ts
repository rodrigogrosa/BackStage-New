import { ObjectsByEntityResponse } from '@backstage/plugin-kubernetes-common';
export interface KubernetesObjects {
    kubernetesObjects: ObjectsByEntityResponse;
    loading: boolean;
    error: string;
}
