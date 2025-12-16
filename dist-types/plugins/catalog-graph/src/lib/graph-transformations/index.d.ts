export type { GraphTransformer, TransformationContext } from './types';
export declare const builtInTransformations: {
    'reduce-edges': import("./types").GraphTransformer;
    'set-distances': import("./types").GraphTransformer;
    'order-forward': import("./types").GraphTransformer;
    'strip-distant-edges': import("./types").GraphTransformer;
    'merge-relations': import("./types").GraphTransformer;
    'remove-backward-edges': import("./types").GraphTransformer;
};
export type BuiltInTransformations = keyof typeof builtInTransformations;
