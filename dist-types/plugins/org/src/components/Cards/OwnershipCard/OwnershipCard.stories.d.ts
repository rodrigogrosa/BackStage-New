declare const _default: {
    title: string;
    component: (props: {
        variant?: import("@backstage/core-components").InfoCardVariants;
        entityFilterKind?: string[];
        hideRelationsToggle?: boolean;
        relationsType?: import("..").EntityRelationAggregation;
        relationAggregation?: import("..").EntityRelationAggregation;
        entityLimit?: number;
        maxScrollHeight?: string;
    }) => import("react/jsx-runtime").JSX.Element;
};
export default _default;
export declare const Default: () => import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>>;
export declare const WithVariableEntityList: {
    argTypes: {
        entityLimit: {
            control: {
                type: string;
            };
        };
    };
    render: ({ entityLimit }: {
        entityLimit: number;
    }) => import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>>;
};
