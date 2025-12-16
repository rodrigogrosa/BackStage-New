import { createValidatedOpenApiRouterFromGeneratedEndpointMap } from '@backstage/backend-openapi-utils';
import { EndpointMap } from './apis';
export declare const spec: {
    readonly openapi: "3.0.3";
    readonly info: {
        readonly title: "events";
        readonly version: "1";
        readonly description: "The Backstage backend plugin that powers the events system.";
        readonly license: {
            readonly name: "Apache-2.0";
            readonly url: "http://www.apache.org/licenses/LICENSE-2.0.html";
        };
        readonly contact: {};
    };
    readonly servers: readonly [{
        readonly url: "/";
    }];
    readonly components: {
        readonly examples: {};
        readonly headers: {};
        readonly parameters: {
            readonly subscriptionId: {
                readonly name: "subscriptionId";
                readonly in: "path";
                readonly required: true;
                readonly allowReserved: true;
                readonly schema: {
                    readonly type: "string";
                };
            };
        };
        readonly requestBodies: {};
        readonly responses: {
            readonly ErrorResponse: {
                readonly description: "An error response from the backend.";
                readonly content: {
                    readonly 'application/json; charset=utf-8': {
                        readonly schema: {
                            readonly $ref: "#/components/schemas/Error";
                        };
                    };
                };
            };
        };
        readonly schemas: {
            readonly Event: {
                readonly type: "object";
                readonly required: readonly ["topic", "payload"];
                readonly properties: {
                    readonly topic: {
                        readonly type: "string";
                        readonly description: "The topic that the event is published on";
                    };
                    readonly payload: {
                        readonly description: "The event payload";
                    };
                };
            };
            readonly Error: {
                readonly type: "object";
                readonly properties: {
                    readonly error: {
                        readonly type: "object";
                        readonly properties: {
                            readonly name: {
                                readonly type: "string";
                            };
                            readonly message: {
                                readonly type: "string";
                            };
                        };
                        readonly required: readonly ["name", "message"];
                    };
                    readonly request: {
                        readonly type: "object";
                        readonly properties: {
                            readonly method: {
                                readonly type: "string";
                            };
                            readonly url: {
                                readonly type: "string";
                            };
                        };
                        readonly required: readonly ["method", "url"];
                    };
                    readonly response: {
                        readonly type: "object";
                        readonly properties: {
                            readonly statusCode: {
                                readonly type: "number";
                            };
                        };
                        readonly required: readonly ["statusCode"];
                    };
                };
                readonly required: readonly ["error", "request", "response"];
            };
        };
        readonly securitySchemes: {
            readonly JWT: {
                readonly type: "http";
                readonly scheme: "bearer";
                readonly bearerFormat: "JWT";
            };
        };
    };
    readonly paths: {
        readonly '/bus/v1/events': {
            readonly post: {
                readonly operationId: "PostEvent";
                readonly description: "Publish a new event";
                readonly responses: {
                    readonly '201': {
                        readonly description: "The event was published successfully";
                    };
                    readonly '204': {
                        readonly description: "The event did not need to be published as all subscribers have already been notified";
                    };
                    readonly default: {
                        readonly $ref: "#/components/responses/ErrorResponse";
                    };
                };
                readonly security: readonly [{}, {
                    readonly JWT: readonly [];
                }];
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly 'application/json': {
                            readonly schema: {
                                readonly type: "object";
                                readonly required: readonly ["event"];
                                readonly properties: {
                                    readonly event: {
                                        readonly $ref: "#/components/schemas/Event";
                                    };
                                    readonly notifiedSubscribers: {
                                        readonly type: "array";
                                        readonly description: "The IDs of subscriptions that have already received this event";
                                        readonly items: {
                                            readonly type: "string";
                                        };
                                    };
                                };
                            };
                            readonly examples: {
                                readonly 'Publishing a simple Event': {
                                    readonly value: {
                                        readonly event: {
                                            readonly topic: "test-topic";
                                            readonly payload: {
                                                readonly myData: "foo";
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
        readonly '/bus/v1/subscriptions/{subscriptionId}': {
            readonly put: {
                readonly operationId: "PutSubscription";
                readonly description: "Ensures that the subscription exists with the provided configuration";
                readonly responses: {
                    readonly '201': {
                        readonly description: "The subscription exists or was created successfully";
                    };
                    readonly default: {
                        readonly $ref: "#/components/responses/ErrorResponse";
                    };
                };
                readonly security: readonly [{}, {
                    readonly JWT: readonly [];
                }];
                readonly parameters: readonly [{
                    readonly $ref: "#/components/parameters/subscriptionId";
                }];
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly 'application/json': {
                            readonly schema: {
                                readonly type: "object";
                                readonly required: readonly ["topics"];
                                readonly properties: {
                                    readonly topics: {
                                        readonly type: "array";
                                        readonly description: "The topics to subscribe to";
                                        readonly items: {
                                            readonly type: "string";
                                        };
                                    };
                                };
                            };
                            readonly examples: {
                                readonly 'Subscribing to a single topic': {
                                    readonly value: {
                                        readonly topics: readonly ["test-topic"];
                                    };
                                };
                            };
                        };
                    };
                };
            };
        };
        readonly '/bus/v1/subscriptions/{subscriptionId}/events': {
            readonly get: {
                readonly operationId: "GetSubscriptionEvents";
                readonly description: "Get new events for the provided subscription";
                readonly responses: {
                    readonly '200': {
                        readonly description: "New events";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly required: readonly ["events"];
                                    readonly properties: {
                                        readonly events: {
                                            readonly type: "array";
                                            readonly items: {
                                                readonly $ref: "#/components/schemas/Event";
                                            };
                                        };
                                    };
                                };
                            };
                        };
                    };
                    readonly '202': {
                        readonly description: "No new events are available. Response will block until the client should try again.";
                    };
                    readonly default: {
                        readonly $ref: "#/components/responses/ErrorResponse";
                    };
                };
                readonly security: readonly [{}, {
                    readonly JWT: readonly [];
                }];
                readonly parameters: readonly [{
                    readonly $ref: "#/components/parameters/subscriptionId";
                }];
            };
        };
    };
};
export declare const createOpenApiRouter: (options?: Parameters<typeof createValidatedOpenApiRouterFromGeneratedEndpointMap>["1"]) => Promise<import("@backstage/backend-openapi-utils").TypedRouter<EndpointMap>>;
