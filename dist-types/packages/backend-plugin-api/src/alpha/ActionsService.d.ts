import { JsonObject, JsonValue } from '@backstage/types';
import { JSONSchema7 } from 'json-schema';
import { BackstageCredentials } from '@backstage/backend-plugin-api';
/**
 * @alpha
 */
export type ActionsServiceAction = {
    id: string;
    name: string;
    title: string;
    description: string;
    schema: {
        input: JSONSchema7;
        output: JSONSchema7;
    };
    attributes: {
        readOnly: boolean;
        destructive: boolean;
        idempotent: boolean;
    };
};
/**
 * @alpha
 */
export interface ActionsService {
    list: (opts: {
        credentials: BackstageCredentials;
    }) => Promise<{
        actions: ActionsServiceAction[];
    }>;
    invoke(opts: {
        id: string;
        input?: JsonObject;
        credentials: BackstageCredentials;
    }): Promise<{
        output: JsonValue;
    }>;
}
