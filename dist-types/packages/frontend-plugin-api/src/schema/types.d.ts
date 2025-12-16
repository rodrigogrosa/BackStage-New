import { JsonObject } from '@backstage/types';
/** @public */
export type PortableSchema<TOutput, TInput = TOutput> = {
    parse: (input: TInput) => TOutput;
    schema: JsonObject;
};
