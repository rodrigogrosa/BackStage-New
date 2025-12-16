import { BackstagePackageJson } from '@backstage/cli-node';
export interface EntryPoint {
    mount: string;
    path: string;
    name: string;
    ext: string;
}
export declare function readEntryPoints(pkg: BackstagePackageJson): Array<EntryPoint>;
