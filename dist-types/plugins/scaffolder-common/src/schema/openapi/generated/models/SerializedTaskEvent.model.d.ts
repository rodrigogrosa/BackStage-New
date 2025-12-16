import { DryRunResultLogInnerBody } from '../models/DryRunResultLogInnerBody.model';
import { TaskEventType } from '../models/TaskEventType.model';
/**
 * SerializedTaskEvent
 * @public
 */
export interface SerializedTaskEvent {
    id: number;
    isTaskRecoverable?: boolean;
    taskId: string;
    body: DryRunResultLogInnerBody;
    type: TaskEventType;
    createdAt: string;
}
