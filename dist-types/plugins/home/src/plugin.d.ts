import { ToolkitContentProps, VisitedByTypeProps, FeaturedDocsCardProps, QuickStartCardProps } from './homePageComponents';
import { StarredEntitiesProps } from './homePageComponents/StarredEntities/Content';
/** @public */
export declare const homePlugin: import("@backstage/core-plugin-api").BackstagePlugin<{
    root: import("@backstage/core-plugin-api").RouteRef<undefined>;
}, {}>;
/** @public */
export declare const HomepageCompositionRoot: (props: {
    title?: string;
    children?: import("react").ReactNode;
}) => import("react/jsx-runtime").JSX.Element;
/** @public */
export declare const ComponentAccordion: (props: {
    title?: string;
    expanded?: boolean;
    Content: () => JSX.Element;
    Actions?: () => JSX.Element;
    Settings?: () => JSX.Element;
    ContextProvider?: (props: any) => JSX.Element;
}) => import("react/jsx-runtime").JSX.Element;
/** @public */
export declare const ComponentTabs: (props: {
    title: string;
    tabs: {
        label: string;
        Component: () => JSX.Element;
    }[];
}) => import("react/jsx-runtime").JSX.Element;
/** @public */
export declare const ComponentTab: (props: {
    title: string;
    Content: () => JSX.Element;
    ContextProvider?: (props: any) => JSX.Element;
}) => import("react/jsx-runtime").JSX.Element;
/**
 * A component to display a playful greeting for the user.
 *
 * @public
 */
export declare const WelcomeTitle: ({ language, variant, }: import("./homePageComponents").WelcomeTitleLanguageProps) => import("react/jsx-runtime").JSX.Element;
/**
 * A component to display a company logo for the user.
 *
 * @public
 */
export declare const HomePageCompanyLogo: (props: {
    logo?: import("react").ReactNode;
    className?: string;
}) => import("react/jsx-runtime").JSX.Element;
/** @public */
export declare const HomePageRandomJoke: (props: import("@backstage/plugin-home-react").CardExtensionProps<{
    defaultCategory?: "any" | "programming";
}>) => import("react/jsx-runtime").JSX.Element;
/**
 * A component to display a list of tools for the user.
 *
 * @public
 */
export declare const HomePageToolkit: (props: import("@backstage/plugin-home-react").CardExtensionProps<ToolkitContentProps>) => import("react/jsx-runtime").JSX.Element;
/**
 * A component to display a list of starred entities for the user.
 *
 * @public
 */
export declare const HomePageStarredEntities: (props: import("@backstage/plugin-home-react").CardExtensionProps<Partial<StarredEntitiesProps>>) => import("react/jsx-runtime").JSX.Element;
/**
 * A component to display a configurable list of clocks for various time zones.
 *
 * @public
 */
export declare const HeaderWorldClock: (props: {
    clockConfigs: import("./homePageComponents").ClockConfig[];
    customTimeFormat?: Intl.DateTimeFormatOptions;
}) => import("react/jsx-runtime").JSX.Element | null;
/**
 * Display top visited pages for the homepage
 * @public
 */
export declare const HomePageTopVisited: (props: import("@backstage/plugin-home-react").CardExtensionProps<Partial<VisitedByTypeProps>>) => import("react/jsx-runtime").JSX.Element;
/**
 * Display recently visited pages for the homepage
 * @public
 */
export declare const HomePageRecentlyVisited: (props: import("@backstage/plugin-home-react").CardExtensionProps<Partial<VisitedByTypeProps>>) => import("react/jsx-runtime").JSX.Element;
/**
 * A component to display specific Featured Docs.
 *
 * @public
 */
export declare const FeaturedDocsCard: (props: import("@backstage/plugin-home-react").CardExtensionProps<FeaturedDocsCardProps>) => import("react/jsx-runtime").JSX.Element;
/**
 * A component to display Quick Start information.
 *
 * @public
 */
export declare const QuickStartCard: (props: import("@backstage/plugin-home-react").CardExtensionProps<QuickStartCardProps>) => import("react/jsx-runtime").JSX.Element;
