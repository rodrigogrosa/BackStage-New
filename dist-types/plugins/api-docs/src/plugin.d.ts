import { ApiEntity } from '@backstage/catalog-model';
/** @public */
export declare const apiDocsPlugin: import("@backstage/core-plugin-api").BackstagePlugin<{
    root: import("@backstage/core-plugin-api").RouteRef<undefined>;
}, {
    registerApi: import("@backstage/core-plugin-api").ExternalRouteRef<undefined, true>;
}>;
/** @public */
export declare const ApiExplorerPage: (props: import("./components").DefaultApiExplorerPageProps) => import("react/jsx-runtime").JSX.Element;
/** @public */
export declare const EntityApiDefinitionCard: () => import("react/jsx-runtime").JSX.Element;
/** @public */
export declare const EntityConsumedApisCard: (props: {
    variant?: import("@backstage/core-components").InfoCardVariants;
    title?: string;
    columns?: import("@backstage/core-components").TableColumn<ApiEntity>[];
    tableOptions?: import("@backstage/core-components").TableOptions;
}) => import("react/jsx-runtime").JSX.Element;
/** @public */
export declare const EntityConsumingComponentsCard: (props: {
    variant?: import("@backstage/core-components").InfoCardVariants;
    columns?: import("@backstage/core-components").TableColumn<import("@backstage/catalog-model").ComponentEntity>[];
}) => import("react/jsx-runtime").JSX.Element;
/** @public */
export declare const EntityProvidedApisCard: (props: {
    variant?: import("@backstage/core-components").InfoCardVariants;
    title?: string;
    columns?: import("@backstage/core-components").TableColumn<ApiEntity>[];
    tableOptions?: import("@backstage/core-components").TableOptions;
}) => import("react/jsx-runtime").JSX.Element;
/** @public */
export declare const EntityProvidingComponentsCard: (props: {
    variant?: import("@backstage/core-components").InfoCardVariants;
    columns?: import("@backstage/core-components").TableColumn<import("@backstage/catalog-model").ComponentEntity>[];
}) => import("react/jsx-runtime").JSX.Element;
/** @public */
export declare const EntityHasApisCard: (props: {
    variant?: import("@backstage/core-components").InfoCardVariants;
    title?: string;
    columns?: import("@backstage/core-components").TableColumn<ApiEntity>[];
    tableOptions?: import("@backstage/core-components").TableOptions;
}) => import("react/jsx-runtime").JSX.Element;
