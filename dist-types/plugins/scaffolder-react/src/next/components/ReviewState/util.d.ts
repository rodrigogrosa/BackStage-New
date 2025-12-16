import { JsonObject, JsonValue } from '@backstage/types';
import { ParsedTemplateSchema } from '../../hooks/useTemplateSchema';
export declare function isJsonObject(value?: JsonValue): value is JsonObject;
export declare function formatKey(key: string): string;
export declare function findSchemaForKey(key: string, schemas: ParsedTemplateSchema[], formState: Partial<{
    [key: string]: JsonValue;
}>): ParsedTemplateSchema | null;
