import { ElementType, PropsWithChildren, ReactNode } from 'react';
import { TabProps } from '@material-ui/core/Tab';
type SubRoute = {
    path: string;
    title: string;
    children: JSX.Element;
    tabProps?: TabProps<ElementType, {
        component?: ElementType;
    }>;
};
export declare function createSubRoutesFromChildren(childrenProps: ReactNode): SubRoute[];
/**
 * TabbedLayout is a compound component, which allows you to define a layout for
 * pages using a sub-navigation mechanism.
 *
 * @remarks
 * Consists of two parts: TabbedLayout and TabbedLayout.Route
 *
 * @example
 * ```jsx
 * <TabbedLayout>
 *   <TabbedLayout.Route path="/example" title="Example tab">
 *     <div>This is rendered under /example/anything-here route</div>
 *   </TabbedLayout.Route>
 * </TabbedLayout>
 * ```
 */
export declare function TabbedLayout(props: PropsWithChildren<{}>): import("react/jsx-runtime").JSX.Element;
export declare namespace TabbedLayout {
    var Route: (props: SubRoute) => null;
}
export {};
