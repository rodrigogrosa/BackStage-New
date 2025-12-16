import { WebMessageResponse } from '../sendWebMessageResponse';
export declare function parseWebMessageResponse(text: string): {
    response: WebMessageResponse;
    origin: string;
};
