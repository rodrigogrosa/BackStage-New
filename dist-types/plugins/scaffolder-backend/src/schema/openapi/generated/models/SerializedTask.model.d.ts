import { TaskSecrets } from '../models/TaskSecrets.model';
import { TaskStatus } from '../models/TaskStatus.model';
/**
 * SerializedTask
 * @public
 */
export interface SerializedTask {
    id: string;
    spec: any;
    status: TaskStatus;
    createdAt: string;
    lastHeartbeatAt?: string;
    createdBy?: string;
    secrets?: TaskSecrets;
    /**
     * A type representing all allowed JSON object values.
     */
    state?: {
        [key: string]: any;
    };
}
