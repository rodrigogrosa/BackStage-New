import { createValidatedOpenApiRouterFromGeneratedEndpointMap } from '@backstage/backend-openapi-utils';
import { EndpointMap } from './apis';
export declare const spec: {
    readonly openapi: "3.0.3";
    readonly info: {
        readonly title: "scaffolder";
        readonly version: "1";
        readonly description: "The Backstage backend plugin that helps you create new things";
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
            readonly createdBy: {
                readonly name: "createdBy";
                readonly in: "query";
                readonly description: "Created by";
                readonly required: false;
                readonly allowReserved: true;
                readonly schema: {
                    readonly type: "array";
                    readonly items: {
                        readonly type: "string";
                    };
                };
            };
            readonly eventsAfter: {
                readonly name: "after";
                readonly in: "query";
                readonly description: "Offset event ID to stream events after.";
                readonly required: false;
                readonly allowReserved: true;
                readonly schema: {
                    readonly type: "integer";
                };
            };
            readonly kind: {
                readonly name: "kind";
                readonly in: "path";
                readonly required: true;
                readonly allowReserved: true;
                readonly schema: {
                    readonly type: "string";
                };
            };
            readonly limit: {
                readonly name: "limit";
                readonly in: "query";
                readonly description: "Number of records to return in the response.";
                readonly required: false;
                readonly allowReserved: true;
                readonly schema: {
                    readonly type: "integer";
                    readonly minimum: 0;
                };
            };
            readonly namespace: {
                readonly name: "namespace";
                readonly in: "path";
                readonly required: true;
                readonly allowReserved: true;
                readonly schema: {
                    readonly type: "string";
                };
            };
            readonly name: {
                readonly name: "name";
                readonly in: "path";
                readonly required: true;
                readonly allowReserved: true;
                readonly schema: {
                    readonly type: "string";
                };
            };
            readonly offset: {
                readonly name: "offset";
                readonly in: "query";
                readonly description: "Number of records to skip in the query page.";
                readonly required: false;
                readonly allowReserved: true;
                readonly schema: {
                    readonly type: "integer";
                    readonly minimum: 0;
                };
            };
            readonly order: {
                readonly name: "order";
                readonly in: "query";
                readonly description: "Order";
                readonly required: false;
                readonly allowReserved: true;
                readonly schema: {
                    readonly type: "array";
                    readonly items: {
                        readonly type: "string";
                    };
                };
            };
            readonly status: {
                readonly name: "status";
                readonly in: "query";
                readonly description: "Status";
                readonly required: false;
                readonly allowReserved: true;
                readonly schema: {
                    readonly type: "array";
                    readonly items: {
                        readonly type: "string";
                    };
                };
            };
            readonly taskId: {
                readonly name: "taskId";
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
            readonly Action: {
                readonly type: "object";
                readonly properties: {
                    readonly id: {
                        readonly type: "string";
                    };
                    readonly description: {
                        readonly type: "string";
                    };
                    readonly examples: {
                        readonly type: "array";
                        readonly items: {
                            readonly $ref: "#/components/schemas/ActionExample";
                        };
                    };
                    readonly schema: {
                        readonly type: "object";
                        readonly properties: {
                            readonly input: {
                                readonly $ref: "#/components/schemas/JsonObject";
                            };
                            readonly output: {
                                readonly $ref: "#/components/schemas/JsonObject";
                            };
                        };
                    };
                };
                readonly required: readonly ["id"];
                readonly description: "The response shape for a single action in the `listActions` call to the `scaffolder-backend`";
            };
            readonly ActionExample: {
                readonly type: "object";
                readonly properties: {
                    readonly description: {
                        readonly type: "string";
                    };
                    readonly example: {
                        readonly type: "string";
                    };
                };
                readonly required: readonly ["description", "example"];
                readonly description: "A single action example";
            };
            readonly DryRunResult: {
                readonly type: "object";
                readonly properties: {
                    readonly log: {
                        readonly type: "array";
                        readonly items: {
                            readonly type: "object";
                            readonly properties: {
                                readonly body: {
                                    readonly allOf: readonly [{
                                        readonly $ref: "#/components/schemas/JsonObject";
                                    }, {
                                        readonly type: "object";
                                        readonly properties: {
                                            readonly message: {
                                                readonly type: "string";
                                            };
                                            readonly status: {
                                                readonly $ref: "#/components/schemas/TaskStatus";
                                            };
                                            readonly stepId: {
                                                readonly type: "string";
                                            };
                                        };
                                        readonly required: readonly ["message"];
                                    }];
                                };
                            };
                            readonly required: readonly ["body"];
                        };
                    };
                    readonly directoryContents: {
                        readonly type: "array";
                        readonly items: {
                            readonly $ref: "#/components/schemas/SerializedFile";
                        };
                    };
                    readonly output: {
                        readonly $ref: "#/components/schemas/JsonObject";
                    };
                };
                readonly required: readonly ["log", "directoryContents", "output"];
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
                            readonly stack: {
                                readonly type: "string";
                            };
                            readonly code: {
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
                readonly required: readonly ["error", "response"];
                readonly additionalProperties: {};
            };
            readonly JsonArray: {
                readonly type: "array";
                readonly items: {
                    readonly $ref: "#/components/schemas/JsonValue";
                };
                readonly description: "A type representing all allowed JSON array values.";
            };
            readonly JsonObject: {
                readonly type: "object";
                readonly properties: {};
                readonly description: "A type representing all allowed JSON object values.";
                readonly additionalProperties: {};
            };
            readonly JsonPrimitive: {
                readonly oneOf: readonly [{
                    readonly type: "boolean";
                }, {
                    readonly type: "number";
                }, {
                    readonly type: "string";
                }, {
                    readonly type: "object";
                    readonly nullable: true;
                }];
                readonly description: "A type representing all allowed JSON primitive values.";
            };
            readonly JsonValue: {
                readonly oneOf: readonly [{
                    readonly $ref: "#/components/schemas/JsonObject";
                }, {
                    readonly $ref: "#/components/schemas/JsonArray";
                }, {
                    readonly $ref: "#/components/schemas/JsonPrimitive";
                }];
                readonly description: "A type representing all allowed JSON values.";
            };
            readonly ListActionsResponse: {
                readonly type: "array";
                readonly items: {
                    readonly $ref: "#/components/schemas/Action";
                };
                readonly description: "The response shape for the `listActions` call to the `scaffolder-backend`";
            };
            readonly ListTasksResponse: {
                readonly type: "object";
                readonly properties: {
                    readonly tasks: {
                        readonly type: "array";
                        readonly items: {
                            readonly $ref: "#/components/schemas/SerializedTask";
                        };
                    };
                    readonly totalTasks: {
                        readonly type: "number";
                    };
                };
                readonly required: readonly ["tasks"];
                readonly description: "The response shape for the `listTasks` call to the `scaffolder-backend`";
            };
            readonly ListTemplatingExtensionsResponse: {
                readonly type: "object";
                readonly properties: {
                    readonly filters: {
                        readonly type: "object";
                        readonly additionalProperties: {
                            readonly $ref: "#/components/schemas/TemplateFilter";
                        };
                    };
                    readonly globals: {
                        readonly type: "object";
                        readonly properties: {
                            readonly functions: {
                                readonly type: "object";
                                readonly additionalProperties: {
                                    readonly $ref: "#/components/schemas/TemplateGlobalFunction";
                                };
                            };
                            readonly values: {
                                readonly type: "object";
                                readonly additionalProperties: {
                                    readonly $ref: "#/components/schemas/TemplateGlobalValue";
                                };
                            };
                        };
                        readonly required: readonly ["functions", "values"];
                    };
                };
                readonly required: readonly ["filters", "globals"];
                readonly description: "The response shape for the `listTemplatingExtensions` call to the `scaffolder-backend`";
            };
            readonly ScaffolderScaffoldOptions: {
                readonly type: "object";
                readonly properties: {
                    readonly templateRef: {
                        readonly type: "string";
                    };
                    readonly values: {
                        readonly type: "object";
                        readonly additionalProperties: {};
                    };
                    readonly secrets: {
                        readonly type: "object";
                        readonly additionalProperties: {
                            readonly type: "string";
                        };
                    };
                };
                readonly required: readonly ["templateRef", "values"];
                readonly description: "The input options to the `scaffold` method of the `ScaffolderClient`.";
            };
            readonly ScaffolderUsageExample: {
                readonly type: "object";
                readonly properties: {
                    readonly description: {
                        readonly type: "string";
                    };
                    readonly example: {
                        readonly type: "string";
                    };
                    readonly notes: {
                        readonly type: "string";
                    };
                };
                readonly required: readonly ["example"];
                readonly description: "A single scaffolder usage example";
            };
            readonly SerializedFile: {
                readonly type: "object";
                readonly properties: {
                    readonly path: {
                        readonly type: "string";
                    };
                    readonly content: {
                        readonly type: "string";
                    };
                    readonly executable: {
                        readonly type: "boolean";
                    };
                    readonly symlink: {
                        readonly type: "boolean";
                    };
                };
                readonly required: readonly ["path", "content"];
            };
            readonly SerializedTaskEvent: {
                readonly type: "object";
                readonly properties: {
                    readonly id: {
                        readonly type: "integer";
                    };
                    readonly isTaskRecoverable: {
                        readonly type: "boolean";
                    };
                    readonly taskId: {
                        readonly type: "string";
                    };
                    readonly body: {
                        readonly allOf: readonly [{
                            readonly $ref: "#/components/schemas/JsonObject";
                        }, {
                            readonly type: "object";
                            readonly properties: {
                                readonly message: {
                                    readonly type: "string";
                                };
                                readonly status: {
                                    readonly $ref: "#/components/schemas/TaskStatus";
                                };
                                readonly stepId: {
                                    readonly type: "string";
                                };
                            };
                            readonly required: readonly ["message"];
                        }];
                    };
                    readonly type: {
                        readonly $ref: "#/components/schemas/TaskEventType";
                    };
                    readonly createdAt: {
                        readonly type: "string";
                    };
                };
                readonly required: readonly ["id", "taskId", "body", "type", "createdAt"];
                readonly description: "SerializedTaskEvent";
            };
            readonly SerializedTask: {
                readonly type: "object";
                readonly properties: {
                    readonly id: {
                        readonly type: "string";
                    };
                    readonly spec: {
                        readonly type: "object";
                    };
                    readonly status: {
                        readonly $ref: "#/components/schemas/TaskStatus";
                    };
                    readonly createdAt: {
                        readonly type: "string";
                    };
                    readonly lastHeartbeatAt: {
                        readonly type: "string";
                    };
                    readonly createdBy: {
                        readonly type: "string";
                    };
                    readonly secrets: {
                        readonly $ref: "#/components/schemas/TaskSecrets";
                    };
                    readonly state: {
                        readonly $ref: "#/components/schemas/JsonObject";
                    };
                };
                readonly required: readonly ["id", "spec", "status", "createdAt"];
                readonly description: "SerializedTask";
            };
            readonly TaskEventType: {
                readonly type: "string";
                readonly description: "TaskEventType";
                readonly enum: readonly ["cancelled", "completion", "log", "recovered"];
            };
            readonly TaskSecrets: {
                readonly allOf: readonly [{
                    readonly type: "object";
                    readonly additionalProperties: {
                        readonly type: "string";
                    };
                }, {
                    readonly type: "object";
                    readonly properties: {
                        readonly backstageToken: {
                            readonly type: "string";
                        };
                    };
                }];
                readonly description: "TaskSecrets";
            };
            readonly TaskStatus: {
                readonly type: "string";
                readonly enum: readonly ["cancelled", "completed", "failed", "open", "processing", "skipped"];
                readonly description: "The status of each step of the Task";
            };
            readonly TemplateGlobalFunction: {
                readonly type: "object";
                readonly properties: {
                    readonly description: {
                        readonly type: "string";
                    };
                    readonly schema: {
                        readonly type: "object";
                        readonly properties: {
                            readonly arguments: {
                                readonly type: "array";
                                readonly items: {
                                    readonly $ref: "#/components/schemas/JsonObject";
                                };
                            };
                            readonly output: {
                                readonly $ref: "#/components/schemas/JsonObject";
                            };
                        };
                    };
                    readonly examples: {
                        readonly type: "array";
                        readonly items: {
                            readonly $ref: "#/components/schemas/ScaffolderUsageExample";
                        };
                    };
                };
                readonly description: "The response shape for a single global function in the `listTemplatingExtensions` call to the `scaffolder-backend`";
            };
            readonly TemplateGlobalValue: {
                readonly type: "object";
                readonly properties: {
                    readonly description: {
                        readonly type: "string";
                    };
                    readonly value: {
                        readonly type: "object";
                        readonly nullable: true;
                    };
                };
                readonly required: readonly ["value"];
                readonly description: "The response shape for a single global value in the `listTemplatingExtensions` call to the `scaffolder-backend`";
            };
            readonly TemplateFilter: {
                readonly type: "object";
                readonly properties: {
                    readonly description: {
                        readonly type: "string";
                    };
                    readonly schema: {
                        readonly type: "object";
                        readonly properties: {
                            readonly input: {
                                readonly $ref: "#/components/schemas/JsonObject";
                            };
                            readonly arguments: {
                                readonly type: "array";
                                readonly items: {
                                    readonly $ref: "#/components/schemas/JsonObject";
                                };
                            };
                            readonly output: {
                                readonly $ref: "#/components/schemas/JsonObject";
                            };
                        };
                    };
                    readonly examples: {
                        readonly type: "array";
                        readonly items: {
                            readonly $ref: "#/components/schemas/ScaffolderUsageExample";
                        };
                    };
                };
                readonly description: "The response shape for a single filter in the `listTemplatingExtensions` call to the `scaffolder-backend`";
            };
            readonly TemplateParameterSchema: {
                readonly type: "object";
                readonly properties: {
                    readonly title: {
                        readonly type: "string";
                    };
                    readonly description: {
                        readonly type: "string";
                    };
                    readonly steps: {
                        readonly type: "array";
                        readonly items: {
                            readonly type: "object";
                            readonly properties: {
                                readonly title: {
                                    readonly type: "string";
                                };
                                readonly description: {
                                    readonly type: "string";
                                };
                                readonly schema: {
                                    readonly type: "object";
                                };
                            };
                            readonly required: readonly ["title", "schema"];
                        };
                    };
                };
                readonly required: readonly ["title", "steps"];
                readonly description: "The shape of each entry of parameters which gets rendered\nas a separate step in the wizard input";
                readonly additionalProperties: {};
            };
            readonly ValidationError: {
                readonly type: "object";
                readonly properties: {
                    readonly path: {
                        readonly type: "array";
                        readonly items: {
                            readonly oneOf: readonly [{
                                readonly type: "string";
                            }, {
                                readonly type: "integer";
                            }];
                        };
                    };
                    readonly property: {
                        readonly type: "string";
                    };
                    readonly message: {
                        readonly type: "string";
                    };
                    readonly instance: {
                        readonly type: "object";
                    };
                    readonly name: {
                        readonly type: "string";
                    };
                    readonly argument: {
                        readonly oneOf: readonly [{
                            readonly type: "boolean";
                        }, {
                            readonly type: "number";
                        }, {
                            readonly type: "object";
                        }, {
                            readonly type: "string";
                        }];
                    };
                    readonly stack: {
                        readonly type: "string";
                    };
                };
                readonly required: readonly ["path", "property", "message", "schema", "instance", "name", "argument", "stack"];
                readonly additionalProperties: {};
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
        readonly '/v2/templates/{namespace}/{kind}/{name}/parameter-schema': {
            readonly get: {
                readonly operationId: "GetTemplateParameterSchema";
                readonly description: "Get template parameter schema.";
                readonly responses: {
                    readonly '200': {
                        readonly description: "Ok";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly $ref: "#/components/schemas/TemplateParameterSchema";
                                };
                            };
                        };
                    };
                    readonly '400': {
                        readonly $ref: "#/components/responses/ErrorResponse";
                    };
                    readonly default: {
                        readonly $ref: "#/components/responses/ErrorResponse";
                    };
                };
                readonly security: readonly [{}, {
                    readonly JWT: readonly [];
                }];
                readonly parameters: readonly [{
                    readonly $ref: "#/components/parameters/namespace";
                }, {
                    readonly $ref: "#/components/parameters/kind";
                }, {
                    readonly $ref: "#/components/parameters/name";
                }];
            };
        };
        readonly '/v2/actions': {
            readonly get: {
                readonly operationId: "ListActions";
                readonly description: "Returns a list of all installed actions.";
                readonly responses: {
                    readonly '200': {
                        readonly description: "Ok";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly $ref: "#/components/schemas/ListActionsResponse";
                                };
                            };
                        };
                    };
                };
                readonly security: readonly [{}, {
                    readonly JWT: readonly [];
                }];
                readonly parameters: readonly [];
            };
        };
        readonly '/v2/tasks': {
            readonly get: {
                readonly operationId: "ListTasks";
                readonly description: "Returns a list of tasks, filtering by ownership and/or status if given.";
                readonly responses: {
                    readonly '200': {
                        readonly description: "Ok";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly $ref: "#/components/schemas/ListTasksResponse";
                                };
                            };
                        };
                    };
                };
                readonly security: readonly [{}, {
                    readonly JWT: readonly [];
                }];
                readonly parameters: readonly [{
                    readonly $ref: "#/components/parameters/createdBy";
                }, {
                    readonly $ref: "#/components/parameters/limit";
                }, {
                    readonly $ref: "#/components/parameters/offset";
                }, {
                    readonly $ref: "#/components/parameters/order";
                }, {
                    readonly $ref: "#/components/parameters/status";
                }];
            };
            readonly post: {
                readonly operationId: "Scaffold";
                readonly description: "Executes the scaffolding of a component, given a template and its\nparameter values.";
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly 'application/json': {
                            readonly schema: {
                                readonly $ref: "#/components/schemas/ScaffolderScaffoldOptions";
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly '201': {
                        readonly description: "Created";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly id: {
                                            readonly type: "string";
                                        };
                                    };
                                    readonly required: readonly ["id"];
                                };
                            };
                        };
                    };
                    readonly '400': {
                        readonly description: "Validation errors.";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly errors: {
                                            readonly type: "array";
                                            readonly items: {
                                                readonly $ref: "#/components/schemas/ValidationError";
                                            };
                                        };
                                    };
                                    readonly required: readonly ["errors"];
                                };
                            };
                        };
                    };
                };
                readonly security: readonly [{}, {
                    readonly JWT: readonly [];
                }];
                readonly parameters: readonly [];
            };
        };
        readonly '/v2/tasks/{taskId}': {
            readonly get: {
                readonly operationId: "GetTask";
                readonly description: "Get a task by ID.";
                readonly responses: {
                    readonly '200': {
                        readonly description: "Ok";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly $ref: "#/components/schemas/SerializedTask";
                                };
                            };
                        };
                    };
                    readonly '403': {
                        readonly $ref: "#/components/responses/ErrorResponse";
                    };
                };
                readonly security: readonly [{}, {
                    readonly JWT: readonly [];
                }];
                readonly parameters: readonly [{
                    readonly $ref: "#/components/parameters/taskId";
                }];
            };
        };
        readonly '/v2/tasks/{taskId}/cancel': {
            readonly post: {
                readonly operationId: "CancelTask";
                readonly description: "Sends a signal to a task broker to cancel the running task by taskId.";
                readonly responses: {
                    readonly '200': {
                        readonly description: "Ok";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly status: {
                                            readonly $ref: "#/components/schemas/TaskStatus";
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
                readonly security: readonly [{}, {
                    readonly JWT: readonly [];
                }];
                readonly parameters: readonly [{
                    readonly $ref: "#/components/parameters/taskId";
                }];
            };
        };
        readonly '/v2/tasks/{taskId}/retry': {
            readonly post: {
                readonly operationId: "Retry";
                readonly description: "Starts the task again from the point where it failed.";
                readonly requestBody: {
                    readonly required: false;
                    readonly content: {
                        readonly 'application/json': {
                            readonly schema: {
                                readonly type: "object";
                                readonly properties: {
                                    readonly secrets: {
                                        readonly type: "object";
                                        readonly additionalProperties: {
                                            readonly type: "string";
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly '201': {
                        readonly description: "Ok";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly id: {
                                            readonly type: "string";
                                        };
                                    };
                                    readonly required: readonly ["id"];
                                };
                            };
                        };
                    };
                };
                readonly security: readonly [{}, {
                    readonly JWT: readonly [];
                }];
                readonly parameters: readonly [{
                    readonly $ref: "#/components/parameters/taskId";
                }];
            };
        };
        readonly '/v2/tasks/{taskId}/events': {
            readonly get: {
                readonly operationId: "StreamLogsPolling";
                readonly description: "Get events for a task by ID.";
                readonly responses: {
                    readonly '200': {
                        readonly description: "Ok";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly type: "array";
                                    readonly items: {
                                        readonly $ref: "#/components/schemas/SerializedTaskEvent";
                                    };
                                };
                            };
                        };
                    };
                    readonly '403': {
                        readonly $ref: "#/components/responses/ErrorResponse";
                    };
                };
                readonly parameters: readonly [{
                    readonly $ref: "#/components/parameters/eventsAfter";
                }, {
                    readonly $ref: "#/components/parameters/taskId";
                }];
            };
        };
        readonly '/v2/dry-run': {
            readonly post: {
                readonly operationId: "DryRun";
                readonly description: "Perform a dry-run of a template";
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly 'application/json': {
                            readonly schema: {
                                readonly type: "object";
                                readonly properties: {
                                    readonly template: {
                                        readonly type: "object";
                                    };
                                    readonly values: {
                                        readonly $ref: "#/components/schemas/JsonObject";
                                    };
                                    readonly secrets: {
                                        readonly type: "object";
                                        readonly additionalProperties: {
                                            readonly type: "string";
                                        };
                                    };
                                    readonly directoryContents: {
                                        readonly type: "array";
                                        readonly items: {
                                            readonly type: "object";
                                            readonly properties: {
                                                readonly path: {
                                                    readonly type: "string";
                                                };
                                                readonly base64Content: {
                                                    readonly type: "string";
                                                };
                                            };
                                        };
                                    };
                                };
                                readonly required: readonly ["template", "values", "directoryContents"];
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly '200': {
                        readonly description: "Ok";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly allOf: readonly [{
                                        readonly $ref: "#/components/schemas/DryRunResult";
                                    }, {
                                        readonly type: "object";
                                        readonly properties: {
                                            readonly steps: {
                                                readonly type: "array";
                                                readonly items: {
                                                    readonly type: "object";
                                                    readonly properties: {
                                                        readonly id: {
                                                            readonly type: "string";
                                                        };
                                                        readonly name: {
                                                            readonly type: "string";
                                                        };
                                                        readonly action: {
                                                            readonly type: "string";
                                                        };
                                                    };
                                                    readonly required: readonly ["id", "name", "action"];
                                                    readonly additionalProperties: {};
                                                };
                                            };
                                            readonly directoryContents: {
                                                readonly type: "array";
                                                readonly items: {
                                                    readonly type: "object";
                                                    readonly properties: {
                                                        readonly path: {
                                                            readonly type: "string";
                                                        };
                                                        readonly executable: {
                                                            readonly type: "boolean";
                                                        };
                                                        readonly base64Content: {
                                                            readonly type: "string";
                                                        };
                                                    };
                                                    readonly required: readonly ["path", "base64Content"];
                                                };
                                            };
                                        };
                                        readonly required: readonly ["steps"];
                                    }];
                                };
                            };
                        };
                    };
                    readonly '400': {
                        readonly description: "Validation errors.";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly errors: {
                                            readonly type: "array";
                                            readonly items: {
                                                readonly $ref: "#/components/schemas/ValidationError";
                                            };
                                        };
                                    };
                                    readonly required: readonly ["errors"];
                                };
                            };
                        };
                    };
                };
                readonly parameters: readonly [];
            };
        };
        readonly '/v2/autocomplete/{provider}/{resource}': {
            readonly post: {
                readonly operationId: "Autocomplete";
                readonly description: "Perform an autocomplete for the given provider and resource.";
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly 'application/json': {
                            readonly schema: {
                                readonly type: "object";
                                readonly properties: {
                                    readonly context: {
                                        readonly type: "object";
                                        readonly additionalProperties: {
                                            readonly type: "string";
                                        };
                                    };
                                    readonly token: {
                                        readonly type: "string";
                                    };
                                };
                                readonly required: readonly ["context", "token"];
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly '200': {
                        readonly description: "Ok";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly results: {
                                            readonly type: "array";
                                            readonly items: {
                                                readonly type: "object";
                                                readonly properties: {
                                                    readonly title: {
                                                        readonly type: "string";
                                                    };
                                                    readonly id: {
                                                        readonly type: "string";
                                                    };
                                                };
                                                readonly required: readonly ["id"];
                                            };
                                        };
                                    };
                                    readonly required: readonly ["results"];
                                };
                            };
                        };
                    };
                    readonly '400': {
                        readonly description: "Unsupported provider.";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly type: "object";
                                    readonly properties: {
                                        readonly message: {
                                            readonly type: "string";
                                        };
                                        readonly name: {
                                            readonly type: "string";
                                        };
                                    };
                                };
                            };
                        };
                    };
                };
                readonly parameters: readonly [{
                    readonly in: "path";
                    readonly name: "provider";
                    readonly required: true;
                    readonly allowReserved: true;
                    readonly schema: {
                        readonly type: "string";
                    };
                }, {
                    readonly in: "path";
                    readonly name: "resource";
                    readonly required: true;
                    readonly allowReserved: true;
                    readonly schema: {
                        readonly type: "string";
                    };
                }];
            };
        };
        readonly '/v2/templating-extensions': {
            readonly get: {
                readonly operationId: "ListTemplatingExtensions";
                readonly description: "Returns a structure describing the available templating extensions.";
                readonly responses: {
                    readonly '200': {
                        readonly description: "Ok";
                        readonly content: {
                            readonly 'application/json': {
                                readonly schema: {
                                    readonly $ref: "#/components/schemas/ListTemplatingExtensionsResponse";
                                };
                            };
                        };
                    };
                };
                readonly security: readonly [{}, {
                    readonly JWT: readonly [];
                }];
                readonly parameters: readonly [];
            };
        };
    };
};
export declare const createOpenApiRouter: (options?: Parameters<typeof createValidatedOpenApiRouterFromGeneratedEndpointMap>["1"]) => Promise<import("@backstage/backend-openapi-utils").TypedRouter<EndpointMap>>;
