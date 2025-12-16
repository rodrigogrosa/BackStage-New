import { TaskStatus } from '../models/TaskStatus.model';
/**
 * @public
 */
export interface DryRunResultLogInnerBodyAllOf {
    message: string;
    status?: TaskStatus;
    stepId?: string;
}
