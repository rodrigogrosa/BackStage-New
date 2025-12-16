import { OpaqueType } from '@internal/opaque';
import { z } from 'zod';
import { ScaffolderFormDecorator, ScaffolderFormDecoratorContext } from '@backstage/plugin-scaffolder-react/alpha';
import { AnyApiRef } from '@backstage/frontend-plugin-api';
/** @alpha */
export declare const OpaqueFormDecorator: OpaqueType<{
    public: ScaffolderFormDecorator;
    versions: {
        readonly version: "v1";
        readonly id: string;
        readonly schema?: {
            input?: { [key in string]: (zImpl: typeof z) => z.ZodType; };
        };
        readonly deps?: { [key in string]: AnyApiRef; };
        readonly decorator: (ctx: ScaffolderFormDecoratorContext, deps: { [depName in string]: AnyApiRef["T"]; }) => Promise<void>;
    };
}>;
