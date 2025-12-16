import { Request } from 'express';
import { z } from 'zod';
declare const schema: z.ZodObject<{
    entityRefs: z.ZodArray<z.ZodString, "many">;
    fields: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    entityRefs: string[];
    fields?: string[] | undefined;
}, {
    entityRefs: string[];
    fields?: string[] | undefined;
}>;
export declare function entitiesBatchRequest(req: Request): z.infer<typeof schema>;
export {};
