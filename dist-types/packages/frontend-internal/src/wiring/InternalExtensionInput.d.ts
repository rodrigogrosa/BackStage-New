import { ExtensionInput } from '@backstage/frontend-plugin-api';
import { OpaqueType } from '@internal/opaque';
export type ExtensionInputContext = {
    input: string;
    kind?: string;
    name?: string;
};
export declare const OpaqueExtensionInput: OpaqueType<{
    public: ExtensionInput;
    versions: {
        readonly version: undefined;
        readonly context?: ExtensionInputContext;
        withContext?(context: ExtensionInputContext): ExtensionInput;
    };
}>;
