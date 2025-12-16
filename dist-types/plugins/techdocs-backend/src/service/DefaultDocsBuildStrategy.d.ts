import { Entity } from '@backstage/catalog-model';
import { Config } from '@backstage/config';
import { DocsBuildStrategy } from '@backstage/plugin-techdocs-node';
export declare class DefaultDocsBuildStrategy implements DocsBuildStrategy {
    private readonly config;
    private constructor();
    static fromConfig(config: Config): DefaultDocsBuildStrategy;
    shouldBuild(_: {
        entity: Entity;
    }): Promise<boolean>;
}
