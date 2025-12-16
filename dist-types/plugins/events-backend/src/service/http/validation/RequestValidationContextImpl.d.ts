import { RequestRejectionDetails, RequestValidationContext } from '@backstage/plugin-events-node';
export declare class RequestValidationContextImpl implements RequestValidationContext {
    #private;
    reject(details?: Partial<RequestRejectionDetails>): void;
    wasRejected(): boolean;
    get rejectionDetails(): RequestRejectionDetails | undefined;
}
