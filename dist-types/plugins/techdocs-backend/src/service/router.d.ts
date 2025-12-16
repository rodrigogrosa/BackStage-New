import { Response } from 'express';
import { DocsSynchronizerSyncOpts } from './DocsSynchronizer';
/**
 * Create an event-stream response that emits the events 'log', 'error', and 'finish'.
 *
 * @param res - the response to write the event-stream to
 * @returns A tuple of <log, error, finish> callbacks to emit messages. A call to 'error' or 'finish'
 *          will close the event-stream.
 */
export declare function createEventStream(res: Response<any, any>): DocsSynchronizerSyncOpts;
