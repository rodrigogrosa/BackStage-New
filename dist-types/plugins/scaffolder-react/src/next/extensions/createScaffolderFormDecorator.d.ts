import { AnyApiRef } from '@backstage/core-plugin-api';
import { JsonObject, JsonValue } from '@backstage/types';
import { z } from 'zod';
/** @alpha */
export type ScaffolderFormDecoratorContext<TInput extends JsonObject = JsonObject> = {
    input: TInput;
    formState: Record<string, JsonValue>;
    setFormState: (fn: (currentState: Record<string, JsonValue>) => Record<string, JsonValue>) => void;
    setSecrets: (fn: (currentState: Record<string, string>) => Record<string, string>) => void;
};
/** @alpha */
export type ScaffolderFormDecorator<TInput extends JsonObject = JsonObject> = {
    readonly $$type: '@backstage/scaffolder/FormDecorator';
    readonly id: string;
    readonly TInput: TInput;
};
/**
 * Method for creating decorators which can be used to collect
 * secrets from the user before submitting to the backend.
 * @alpha
 */
export declare function createScaffolderFormDecorator<TInputSchema extends {
    [key in string]: (zImpl: typeof z) => z.ZodType;
} = {
    [key in string]: (zImpl: typeof z) => z.ZodType;
}, TDeps extends {
    [key in string]: AnyApiRef;
} = {
    [key in string]: AnyApiRef;
}, TInput extends JsonObject = {
    [key in keyof TInputSchema]: z.infer<ReturnType<TInputSchema[key]>>;
}>(options: {
    id: string;
    schema?: {
        input?: TInputSchema;
    };
    deps?: TDeps;
    decorator: (ctx: ScaffolderFormDecoratorContext<TInput>, deps: TDeps extends {
        [key in string]: AnyApiRef;
    } ? {
        [key in keyof TDeps]: TDeps[key]['T'];
    } : never) => Promise<void>;
}): ScaffolderFormDecorator<TInput>;
