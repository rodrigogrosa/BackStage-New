import { ExternalDependency } from '@backstage/plugin-devtools-common';
export declare function useExternalDependencies(): {
    externalDependencies?: ExternalDependency[];
    loading: boolean;
    error?: Error;
};
