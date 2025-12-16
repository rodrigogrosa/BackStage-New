import { Project } from 'ts-morph';
interface ProductionPackOptions {
    packageDir: string;
    targetDir?: string;
    /**
     * Enables package feature detection using this TS-morph project.
     */
    featureDetectionProject?: Project;
}
export declare function productionPack(options: ProductionPackOptions): Promise<void>;
export declare function revertProductionPack(packageDir: string): Promise<void>;
export {};
