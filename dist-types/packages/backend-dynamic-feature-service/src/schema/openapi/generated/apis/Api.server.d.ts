import { Remote } from '../models/Remote.model';
/**
 * @public
 */
export type GetRemotes = {
    response: Array<Remote> | Error | Error;
};
export type EndpointMap = {
    '#get|/remotes': GetRemotes;
};
