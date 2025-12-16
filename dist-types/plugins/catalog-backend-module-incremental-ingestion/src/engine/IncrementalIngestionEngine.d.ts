import type { DeferredEntity } from '@backstage/plugin-catalog-node';
import { IterationEngine, IterationEngineOptions } from '../types';
import { EventParams } from '@backstage/plugin-events-node';
export declare class IncrementalIngestionEngine implements IterationEngine {
    private options;
    private readonly restLength;
    private readonly burstLength;
    private readonly backoff;
    private readonly lastStarted;
    private readonly lastCompleted;
    private manager;
    constructor(options: IterationEngineOptions);
    taskFn(signal: AbortSignal): Promise<void>;
    handleNextAction(signal: AbortSignal): Promise<void>;
    getCurrentAction(): Promise<{
        ingestionId: string;
        nextAction: string;
        attempts: number;
        nextActionAt: number;
    } | undefined>;
    ingestOneBurst(id: string, signal: AbortSignal): Promise<boolean>;
    mark(options: {
        id: string;
        sequence: number;
        entities?: DeferredEntity[];
        done: boolean;
        cursor?: unknown;
    }): Promise<void>;
    onEvent(params: EventParams): Promise<void>;
    supportsEventTopics(): string[];
}
