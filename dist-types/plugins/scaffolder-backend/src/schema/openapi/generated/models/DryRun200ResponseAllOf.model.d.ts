import { DryRun200ResponseAllOfDirectoryContentsInner } from '../models/DryRun200ResponseAllOfDirectoryContentsInner.model';
import { DryRun200ResponseAllOfStepsInner } from '../models/DryRun200ResponseAllOfStepsInner.model';
/**
 * @public
 */
export interface DryRun200ResponseAllOf {
    steps: Array<DryRun200ResponseAllOfStepsInner>;
    directoryContents?: Array<DryRun200ResponseAllOfDirectoryContentsInner>;
}
