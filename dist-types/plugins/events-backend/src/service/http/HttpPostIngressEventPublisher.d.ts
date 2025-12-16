import { LoggerService } from '@backstage/backend-plugin-api';
import { Config } from '@backstage/config';
import { EventsService, HttpBodyParser, HttpPostIngressOptions } from '@backstage/plugin-events-node';
import express from 'express';
/**
 * Publishes events received from their origin (e.g., webhook events from an SCM system)
 * via HTTP POST endpoint and passes the request body as event payload to the registered subscribers.
 *
 * @public
 */
export declare class HttpPostIngressEventPublisher {
    static fromConfig(env: {
        config: Config;
        events: EventsService;
        ingresses?: {
            [topic: string]: Omit<HttpPostIngressOptions, 'topic'>;
        };
        bodyParsers?: {
            [contentType: string]: HttpBodyParser;
        };
        logger: LoggerService;
    }): HttpPostIngressEventPublisher;
    private readonly events;
    private readonly logger;
    private readonly ingresses;
    private readonly bodyParsers;
    private constructor();
    bind(router: express.Router): void;
    private createRouter;
    private addRouteForTopic;
}
