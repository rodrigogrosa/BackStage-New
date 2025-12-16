import { BackstageCredentials } from '@backstage/backend-plugin-api';
import { Server as McpServer } from '@modelcontextprotocol/sdk/server/index.js';
import { ActionsService } from '@backstage/backend-plugin-api/alpha';
export declare class McpService {
    private readonly actions;
    constructor(actions: ActionsService);
    static create({ actions }: {
        actions: ActionsService;
    }): Promise<McpService>;
    getServer({ credentials }: {
        credentials: BackstageCredentials;
    }): McpServer<{
        method: string;
        params?: {
            [x: string]: unknown;
            task?: {
                [x: string]: unknown;
                ttl?: number | null | undefined;
                pollInterval?: number | undefined;
            } | undefined;
            _meta?: {
                [x: string]: unknown;
                progressToken?: string | number | undefined;
                "io.modelcontextprotocol/related-task"?: {
                    [x: string]: unknown;
                    taskId: string;
                } | undefined;
            } | undefined;
        } | undefined;
    }, {
        method: string;
        params?: {
            [x: string]: unknown;
            _meta?: {
                [x: string]: unknown;
                "io.modelcontextprotocol/related-task"?: {
                    [x: string]: unknown;
                    taskId: string;
                } | undefined;
            } | undefined;
        } | undefined;
    }, {
        [x: string]: unknown;
        _meta?: {
            [x: string]: unknown;
            "io.modelcontextprotocol/related-task"?: {
                [x: string]: unknown;
                taskId: string;
            } | undefined;
        } | undefined;
    }>;
}
