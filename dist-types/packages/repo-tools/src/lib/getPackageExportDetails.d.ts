import type { JsonObject } from '@backstage/types';
export declare function getPackageExportDetails(pkg: JsonObject): Array<{
    name: string;
    distPath: string;
    distTypesPath: string;
}>;
