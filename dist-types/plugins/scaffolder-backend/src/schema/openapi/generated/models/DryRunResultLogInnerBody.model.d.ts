import { TaskStatus } from '../models/TaskStatus.model';
/**
 * @public
 */
export interface DryRunResultLogInnerBody {
    message: string;
    status?: TaskStatus;
    stepId?: string;
}
