import { CheckpointStateValue } from '../alpha';
export * from './serializer';
/**
 * Options for updating a checkpoint in a task.
 *
 * @alpha
 */
export type UpdateTaskCheckpointOptions = {
    key: string;
} & CheckpointStateValue;
