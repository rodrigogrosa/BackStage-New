import { SwappableComponentRef } from '../../components';
/**
 * API for looking up components based on component refs.
 *
 * @public
 */
export interface SwappableComponentsApi {
    getComponent<TInnerComponentProps extends {}, TExternalComponentProps extends {} = TInnerComponentProps>(ref: SwappableComponentRef<TInnerComponentProps, TExternalComponentProps>): (props: TInnerComponentProps) => JSX.Element | null;
}
/**
 * The `ApiRef` of {@link SwappableComponentsApi}.
 *
 * @public
 */
export declare const swappableComponentsApiRef: import("@backstage/frontend-plugin-api").ApiRef<SwappableComponentsApi>;
