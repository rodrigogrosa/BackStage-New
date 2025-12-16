import { CSSProperties, ReactElement, ReactNode } from 'react';
import { Layout } from 'react-grid-layout';
import { z } from 'zod';
import { RJSFSchema, UiSchema } from '@rjsf/utils';
/**
 * Breakpoint options for <CustomHomepageGridProps/>
 *
 * @public
 */
export type Breakpoint = 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
/**
 * Props customizing the <CustomHomepageGrid/> component.
 *
 * @public
 */
export type CustomHomepageGridProps = {
    /**
     * Children contain all widgets user can configure on their own homepage.
     */
    children?: ReactNode;
    /**
     * Default layout for the homepage before users have modified it.
     */
    config?: LayoutConfiguration[];
    /**
     * Title displayed in the header of the grid. If not provided, no title will be shown.
     */
    title?: string;
    /**
     * Height of grid row in pixels.
     * @defaultValue 60
     */
    rowHeight?: number;
    /**
     * Screen width in pixels for different breakpoints.
     * @defaultValue theme breakpoints
     */
    breakpoints?: Record<Breakpoint, number>;
    /**
     * Number of grid columns for different breakpoints.
     * @defaultValue \{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 \}
     */
    cols?: Record<Breakpoint, number>;
    /**
     * Grid container padding (x, y) in pixels for all or specific breakpoints.
     * @defaultValue [0, 0]
     * @example [10, 10]
     * @example \{ lg: [10, 10] \}
     */
    containerPadding?: [number, number] | Record<Breakpoint, [number, number]>;
    /**
     * Grid container margin (x, y) in pixels for all or specific breakpoints.
     * @defaultValue [0, 0]
     * @example [10, 10]
     * @example \{ lg: [10, 10] \}
     */
    containerMargin?: [number, number] | Record<Breakpoint, [number, number]>;
    /**
     * Maximum number of rows user can have in the grid.
     * @defaultValue unlimited
     */
    maxRows?: number;
    /**
     * Custom style for grid.
     */
    style?: CSSProperties;
    /**
     * Compaction type of widgets in the grid. This controls where widgets are moved in case
     * they are overlapping in the grid.
     */
    compactType?: 'vertical' | 'horizontal' | null;
    /**
     * Controls if widgets can overlap in the grid. If true, grid can be placed one over the other.
     * @defaultValue false
     */
    allowOverlap?: boolean;
    /**
     * Controls if widgets can collide with each other. If true, grid items won't change position when being dragged over.
     * @defaultValue true
     */
    preventCollision?: boolean;
};
export declare const LayoutConfigurationSchema: z.ZodObject<{
    component: z.ZodType<ReactElement<any, string | import("react").JSXElementConstructor<any>>, z.ZodTypeDef, ReactElement<any, string | import("react").JSXElementConstructor<any>>>;
    x: z.ZodNumber;
    y: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
    movable: z.ZodOptional<z.ZodBoolean>;
    deletable: z.ZodOptional<z.ZodBoolean>;
    resizable: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    component: ReactElement<any, string | import("react").JSXElementConstructor<any>>;
    height: number;
    width: number;
    x: number;
    y: number;
    deletable?: boolean | undefined;
    movable?: boolean | undefined;
    resizable?: boolean | undefined;
}, {
    component: ReactElement<any, string | import("react").JSXElementConstructor<any>>;
    height: number;
    width: number;
    x: number;
    y: number;
    deletable?: boolean | undefined;
    movable?: boolean | undefined;
    resizable?: boolean | undefined;
}>;
/**
 * Layout configuration that can be passed to the custom home page.
 *
 * @public
 */
export type LayoutConfiguration = {
    component: ReactElement | string;
    x: number;
    y: number;
    width: number;
    height: number;
    movable?: boolean;
    deletable?: boolean;
    resizable?: boolean;
};
export declare const WidgetSchema: z.ZodObject<{
    name: z.ZodString;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    component: z.ZodType<ReactElement<any, string | import("react").JSXElementConstructor<any>>, z.ZodTypeDef, ReactElement<any, string | import("react").JSXElementConstructor<any>>>;
    width: z.ZodOptional<z.ZodNumber>;
    height: z.ZodOptional<z.ZodNumber>;
    minWidth: z.ZodOptional<z.ZodNumber>;
    maxWidth: z.ZodOptional<z.ZodNumber>;
    minHeight: z.ZodOptional<z.ZodNumber>;
    maxHeight: z.ZodOptional<z.ZodNumber>;
    settingsSchema: z.ZodOptional<z.ZodType<RJSFSchema, z.ZodTypeDef, RJSFSchema>>;
    uiSchema: z.ZodOptional<z.ZodType<UiSchema, z.ZodTypeDef, UiSchema>>;
    movable: z.ZodOptional<z.ZodBoolean>;
    deletable: z.ZodOptional<z.ZodBoolean>;
    resizable: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    name: string;
    component: ReactElement<any, string | import("react").JSXElementConstructor<any>>;
    description?: string | undefined;
    title?: string | undefined;
    height?: number | undefined;
    width?: number | undefined;
    maxHeight?: number | undefined;
    maxWidth?: number | undefined;
    minHeight?: number | undefined;
    minWidth?: number | undefined;
    deletable?: boolean | undefined;
    movable?: boolean | undefined;
    resizable?: boolean | undefined;
    settingsSchema?: RJSFSchema | undefined;
    uiSchema?: UiSchema | undefined;
}, {
    name: string;
    component: ReactElement<any, string | import("react").JSXElementConstructor<any>>;
    description?: string | undefined;
    title?: string | undefined;
    height?: number | undefined;
    width?: number | undefined;
    maxHeight?: number | undefined;
    maxWidth?: number | undefined;
    minHeight?: number | undefined;
    minWidth?: number | undefined;
    deletable?: boolean | undefined;
    movable?: boolean | undefined;
    resizable?: boolean | undefined;
    settingsSchema?: RJSFSchema | undefined;
    uiSchema?: UiSchema | undefined;
}>;
export type Widget = z.infer<typeof WidgetSchema>;
declare const GridWidgetSchema: z.ZodObject<{
    id: z.ZodString;
    layout: z.ZodType<Layout, z.ZodTypeDef, Layout>;
    settings: z.ZodRecord<z.ZodString, z.ZodAny>;
    movable: z.ZodOptional<z.ZodBoolean>;
    deletable: z.ZodOptional<z.ZodBoolean>;
    resizable: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    id: string;
    layout: Layout;
    settings: Record<string, any>;
    deletable?: boolean | undefined;
    movable?: boolean | undefined;
    resizable?: boolean | undefined;
}, {
    id: string;
    layout: Layout;
    settings: Record<string, any>;
    deletable?: boolean | undefined;
    movable?: boolean | undefined;
    resizable?: boolean | undefined;
}>;
export type GridWidget = z.infer<typeof GridWidgetSchema>;
export declare const CustomHomepageGridStateV1Schema: z.ZodObject<{
    version: z.ZodLiteral<1>;
    pages: z.ZodRecord<z.ZodString, z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        layout: z.ZodType<Layout, z.ZodTypeDef, Layout>;
        settings: z.ZodRecord<z.ZodString, z.ZodAny>;
        movable: z.ZodOptional<z.ZodBoolean>;
        deletable: z.ZodOptional<z.ZodBoolean>;
        resizable: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        layout: Layout;
        settings: Record<string, any>;
        deletable?: boolean | undefined;
        movable?: boolean | undefined;
        resizable?: boolean | undefined;
    }, {
        id: string;
        layout: Layout;
        settings: Record<string, any>;
        deletable?: boolean | undefined;
        movable?: boolean | undefined;
        resizable?: boolean | undefined;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    version: 1;
    pages: Record<string, {
        id: string;
        layout: Layout;
        settings: Record<string, any>;
        deletable?: boolean | undefined;
        movable?: boolean | undefined;
        resizable?: boolean | undefined;
    }[]>;
}, {
    version: 1;
    pages: Record<string, {
        id: string;
        layout: Layout;
        settings: Record<string, any>;
        deletable?: boolean | undefined;
        movable?: boolean | undefined;
        resizable?: boolean | undefined;
    }[]>;
}>;
export type CustomHomepageGridStateV1 = z.infer<typeof CustomHomepageGridStateV1Schema>;
export {};
