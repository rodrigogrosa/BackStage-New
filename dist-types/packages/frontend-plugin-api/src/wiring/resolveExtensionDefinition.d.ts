import { ExtensionDefinition } from './createExtension';
import { PortableSchema } from '../schema';
/** @public */
export type ExtensionAttachTo = {
    id: string;
    input: string;
} | Array<{
    id: string;
    input: string;
}>;
/**
 * @deprecated Use {@link ExtensionAttachTo} instead.
 * @public
 */
export type ExtensionAttachToSpec = ExtensionAttachTo;
/** @public */
export interface Extension<TConfig, TConfigInput = TConfig> {
    $$type: '@backstage/Extension';
    readonly id: string;
    readonly attachTo: ExtensionAttachToSpec;
    readonly disabled: boolean;
    readonly configSchema?: PortableSchema<TConfig, TConfigInput>;
}
/** @ignore */
export type ResolveExtensionId<TExtension extends ExtensionDefinition, TNamespace extends string> = TExtension extends ExtensionDefinition<{
    kind: infer IKind extends string | undefined;
    name: infer IName extends string | undefined;
    params: any;
}> ? [string] extends [IKind | IName] ? never : (undefined extends IName ? TNamespace : `${TNamespace}/${IName}`) extends infer INamePart extends string ? IKind extends string ? `${IKind}:${INamePart}` : INamePart : never : never;
