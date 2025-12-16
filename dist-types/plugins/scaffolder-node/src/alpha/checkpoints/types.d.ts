import { JsonValue } from '@backstage/types';
/**
 * The status of a checkpoint, indicating whether it succeeded or failed.
 *
 * @alpha
 */
export type CheckpointStatus = 'failed' | 'success';
/**
 * Represents the union of all possible checkpoint state values.
 *
 * @alpha
 */
export type CheckpointStateValue<T extends JsonValue = JsonValue> = {
    status: 'failed';
    reason: string;
} | {
    status: 'success';
    value: T;
};
/**
 * A map of checkpoint keys to their states.
 *
 * @alpha
 */
export type CheckpointState = {
    [key: string]: CheckpointStateValue;
};
/**
 * Context for checkpoint function invocation.
 *
 * @alpha
 */
export type CheckpointContext<T extends JsonValue | void = JsonValue> = {
    /**
     * Unique key for the checkpoint
     */
    key: string;
    /**
     * Function to execute for the checkpoint
     */
    fn: () => Promise<T> | T;
};
