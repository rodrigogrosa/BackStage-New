import { DryRunRequestDirectoryContentsInner } from '../models/DryRunRequestDirectoryContentsInner.model';
/**
 * @public
 */
export interface DryRunRequest {
    template: any;
    /**
     * A type representing all allowed JSON object values.
     */
    values: {
        [key: string]: any;
    };
    secrets?: {
        [key: string]: string;
    };
    directoryContents: Array<DryRunRequestDirectoryContentsInner>;
}
