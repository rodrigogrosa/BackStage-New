import { JsonObject } from '@backstage/types';
import { Writable } from 'stream';
import { ContainerRunner } from './ContainerRunner';
export declare class RailsNewRunner {
    private readonly containerRunner?;
    constructor({ containerRunner }: {
        containerRunner?: ContainerRunner;
    });
    run({ workspacePath, values, logStream, }: {
        workspacePath: string;
        values: JsonObject;
        logStream: Writable;
    }): Promise<void>;
}
