import { createValidatedOpenApiRouterFromGeneratedEndpointMap } from '@backstage/backend-openapi-utils';
import { EndpointMap } from './apis';
export declare const spec: {
    readonly openapi: "3.0.3";
    readonly info: {
        readonly title: ".backstage/dynamic-features";
        readonly version: "1";
        readonly description: "The Backstage backend plugin that serves the frontend plugins module federation manifests and assets";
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
        readonly parameters: {};
        readonly requestBodies: {};
        readonly responses: {
            readonly RemotesResponse: {
                readonly description: "List of Module Federation Remotes exposed by the backend";
                readonly content: {
                    readonly 'application/json': {
                        readonly schema: {
                            readonly $ref: "#/components/schemas/Remotes";
                        };
                    };
                };
            };
            readonly ErrorResponse: {
                readonly description: "An error response from the backend.";
                readonly content: {
                    readonly 'application/json': {
                        readonly schema: {
                            readonly $ref: "#/components/schemas/Error";
                        };
                    };
                };
            };
        };
        readonly schemas: {
            readonly Remotes: {
                readonly type: "array";
                readonly items: {
                    readonly $ref: "#/components/schemas/Remote";
                };
            };
            readonly Remote: {
                readonly description: "Definition of a frontend plugin Module Federation remote served by the backend";
                readonly type: "object";
                readonly properties: {
                    readonly packageName: {
                        readonly description: "Name of the package exposed through this Module Federation remote";
                        readonly type: "string";
                    };
                    readonly remoteInfo: {
                        readonly $ref: "#/components/schemas/RemoteInfo";
                    };
                    readonly exposedModules: {
                        readonly description: "Names of modules exposed by this module federation remote";
                        readonly type: "array";
                        readonly items: {
                            readonly type: "string";
                        };
                    };
                };
                readonly required: readonly ["packageName", "remoteInfo", "exposedModules"];
            };
            readonly RemoteInfo: {
                readonly description: "Definition of a frontend plugin Module Federation remote served by the backend";
                readonly externalDocs: {
                    readonly url: "https://module-federation.io/guide/basic/runtime.html#init";
                };
                readonly type: "object";
                readonly properties: {
                    readonly name: {
                        readonly description: "Name of the module federation remote";
                        readonly type: "string";
                    };
                    readonly entry: {
                        readonly description: "Remote entry, either the remote manifest file, or the remote entry Javascript file.";
                        readonly type: "string";
                    };
                    readonly entryGlobalName: {
                        readonly type: "string";
                    };
                    readonly shareScope: {
                        readonly type: "string";
                    };
                    readonly type: {
                        readonly type: "string";
                        readonly enum: readonly ["var", "module", "assign", "assign-properties", "this", "window", "self", "global", "commonjs", "commonjs2", "commonjs-module", "commonjs-static", "amd", "amd-require", "umd", "umd2", "jsonp", "system"];
                    };
                };
                readonly required: readonly ["name", "entry"];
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
        readonly '/remotes': {
            readonly get: {
                readonly operationId: "GetRemotes";
                readonly description: "Get the Module Federation remote definitions.";
                readonly responses: {
                    readonly '200': {
                        readonly $ref: "#/components/responses/RemotesResponse";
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
                readonly parameters: readonly [];
            };
        };
    };
};
export declare const createOpenApiRouter: (options?: Parameters<typeof createValidatedOpenApiRouterFromGeneratedEndpointMap>["1"]) => Promise<import("@backstage/backend-openapi-utils").TypedRouter<EndpointMap>>;
