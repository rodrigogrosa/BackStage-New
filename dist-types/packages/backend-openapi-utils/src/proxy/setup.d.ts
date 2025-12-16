import * as mockttp from 'mockttp';
import { OpenApiProxyValidator } from '../schema/validation';
import { Server } from 'http';
export declare class Proxy {
    #private;
    server: mockttp.Mockttp;
    requestResponsePairs: Map<mockttp.CompletedRequest, mockttp.CompletedResponse>;
    validator: OpenApiProxyValidator;
    forwardTo: {
        port: number;
    };
    express: {
        server: Server | undefined;
    };
    constructor();
    setup(): Promise<void>;
    initialize(url: string, server: Server): Promise<void>;
    stop(): void;
    get url(): string;
}
