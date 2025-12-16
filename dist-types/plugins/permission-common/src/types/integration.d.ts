import zodToJsonSchema from 'zod-to-json-schema';
import { Permission } from './permission';
/**
 * Serialized permission rules, with the paramsSchema
 * converted from a ZodSchema to a JsonSchema.
 *
 * @public
 */
export type MetadataResponseSerializedRule = {
    name: string;
    description: string;
    resourceType: string;
    paramsSchema?: ReturnType<typeof zodToJsonSchema>;
};
/**
 * Response type for the .metadata endpoint in
 * {@link @backstage/plugin-permission-node#createPermissionIntegrationRouter}
 *
 * @public
 */
export type MetadataResponse = {
    permissions?: Permission[];
    rules: MetadataResponseSerializedRule[];
};
