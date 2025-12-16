import { Server as McpServer } from '@modelcontextprotocol/sdk/server/index.js';
type RequestResultType = ReturnType<Parameters<McpServer['setRequestHandler']>[1]>;
/**
 * Wraps a request function with an error handler that turns known Backstage
 * errors into user-friendly messages, instead of failing the request
 * generically with a 500.
 */
export declare function handleErrors(fn: () => RequestResultType | Promise<RequestResultType>): Promise<RequestResultType>;
export {};
