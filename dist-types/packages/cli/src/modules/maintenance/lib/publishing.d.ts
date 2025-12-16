import { BackstagePackage } from '@backstage/cli-node';
/**
 * A basic check that throws if a packages doesn't contain required backstage metadata for publishing
 */
export declare function publishPreflightCheck(pkg: BackstagePackage): void;
