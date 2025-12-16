/**
 * Details for how to respond to the rejection
 * of the received HTTP request transmitting an event payload.
 *
 * @public
 */
export interface RequestRejectionDetails {
    status: number;
    payload: unknown;
}
