import '@asyncapi/react-component/styles/default.css';
/** @public */
export type AsyncApiResolver = {
    schema: string;
    order: number;
    canRead: boolean;
    read(uri: any): Promise<string>;
};
type Props = {
    definition: string;
    resolvers?: AsyncApiResolver[];
};
export declare const AsyncApiDefinition: ({ definition, resolvers, }: Props) => JSX.Element;
export {};
