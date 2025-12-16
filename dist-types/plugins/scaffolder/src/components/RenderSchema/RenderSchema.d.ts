import { ClassNameMap } from '@material-ui/core/styles/withStyles';
import { JSONSchema7Definition, JSONSchema7Type } from 'json-schema';
import { FC } from 'react';
import { SchemaRenderContext, SchemaRenderStrategy } from './types';
export declare const RenderEnum: FC<{
    e: JSONSchema7Type[];
    classes: ClassNameMap;
    [key: string]: any;
}>;
export declare const RenderSchema: ({ strategy, context, schema, }: {
    strategy: SchemaRenderStrategy;
    context: SchemaRenderContext;
    schema?: JSONSchema7Definition;
}) => import("react/jsx-runtime").JSX.Element;
